'use strict';
/* ===== Core: world, stats, items, skills, combat, AI, rendering, network ===== */
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let vw=0,vh=0,dpr=1;
function resize(){dpr=Math.min(window.devicePixelRatio||1,2);vw=innerWidth;vh=innerHeight;cv.width=vw*dpr;cv.height=vh*dpr}
addEventListener('resize',resize);resize();
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=it=>ITEMS[it.id];
const G={id:null,def:null,tiles:null,W:0,H:0,baked:null,mobs:[],drops:[],zones:[],fxs:[],floats:[],projs:[],peers:new Map(),T:0,gm:false,god:false,spdMul:1,mx:0,my:0,started:false,keys:{},cam:{x:0,y:0},dirty:true,room:null,UID:Math.random().toString(36).slice(2,10),autoLoot:true,mapCache:{}};
let me=null,P=null;
const STATS=['str','agi','vit','int','dex','luk'];
const EQ_SLOTS=['head','weapon','shield','armor','garment','shoes','acc1','acc2'];
const statCost=v=>v>=99?1e9:Math.floor((v-1)/10)+2;

/* ---------- Maps ---------- */
function genTiles(def){
 const W=def.w,H=def.h,R=rng(def.seed),nz=[];for(let i=0;i<(W+3)*(H+3);i++)nz.push(R());
 const lerp=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
 const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=sm(x-xi),fy=sm(y-yi),g=(a,b)=>nz[b*(W+3)+a];return lerp(lerp(g(xi,yi),g(xi+1,yi),fx),lerp(g(xi,yi+1),g(xi+1,yi+1),fx),fy)};
 const t=new Uint8Array(W*H),th=def.theme;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let v=0;
  if(Math.min(x,y,W-1-x,H-1-y)<2)v=3;
  else if(th==='field'){const n=vn(x/6,y/6)*.65+vn(x/2.3,y/2.3)*.35;if(n>.64)v=1;else if(n<.2)v=2}
  else if(th==='cave'){const n=vn(x/5,y/5)*.7+vn(x/2,y/2)*.3;if(n>.56)v=3;else if(n>.5&&hsh(x,y,3)>.8)v=1;else if(n<.12)v=2}
  else if(th==='waste'){const n=vn(x/5,y/5)*.7+vn(x/2,y/2)*.3;if(n>.62)v=3;else if(n<.17)v=2;else if(n>.55&&hsh(x,y,5)>.75)v=1}
  t[y*W+x]=v}
 if(th==='town'){for(const[x0,y0,w,h]of[[7,12,5,3],[36,12,5,3],[7,33,5,3],[36,33,5,3],[16,8,4,3],[28,8,4,3]])for(let y=0;y<h;y++)for(let x=0;x<w;x++)t[(y0+y)*W+x0+x]=4;
  for(const[x,y]of[[13,18],[35,18],[13,28],[35,28],[18,36],[30,36],[18,16],[30,16]])t[y*W+x]=1;for(const[x,y]of[[23,21],[24,21],[23,22],[24,22]])t[y*W+x]=2}
 const carve=(x0,y0,x1,y1)=>{let x=x0,y=y0;const set=(a,b)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const px=a+dx,py=b+dy;if(Math.min(px,py,W-1-px,H-1-py)>=2&&!(th==='town'&&t[py*W+px]===4))t[py*W+px]=0}};
  while(x!==x1){set(x,y);x+=x1>x?1:-1}while(y!==y1){set(x,y);y+=y1>y?1:-1}set(x,y)};
 const pts=[def.start].concat(def.warps.map(w=>[w.x,w.y]));
 for(let i=1;i<pts.length;i++){carve(pts[0][0],pts[0][1],pts[i][0],pts[i][1])}
 for(const p of pts)for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const px=p[0]+dx,py=p[1]+dy;if(Math.min(px,py,W-1-px,H-1-py)>=2&&!(th==='town'&&t[py*W+px]===4)&&!(th==='town'&&(px>=23&&px<=24&&py>=21&&py<=22)))t[py*W+px]=0}
 return t}
const solid=(x,y)=>x<0||y<0||x>=G.W||y>=G.H||G.tiles[y*G.W+x]!==0;
const canMove=(x,y,r)=>!(solid(Math.floor((x-r)/TS),Math.floor((y-r)/TS))||solid(Math.floor((x+r)/TS),Math.floor((y-r)/TS))||solid(Math.floor((x-r)/TS),Math.floor((y+r)/TS))||solid(Math.floor((x+r)/TS),Math.floor((y+r)/TS)));
function mv(e,dx,dy,r){const ox=e.x,oy=e.y;if(canMove(e.x+dx,e.y,r))e.x+=dx;if(canMove(e.x,e.y+dy,r))e.y+=dy;return Math.abs(e.x-ox)+Math.abs(e.y-oy)}
function floodReach(start){const W=G.W,H=G.H,seen=new Uint8Array(W*H),q=[start[1]*W+start[0]];seen[q[0]]=1;
 while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(!seen[j]&&G.tiles[j]===0){seen[j]=1;q.push(j)}}}return seen}
function spawnMob(id,x,y){const d=MOBS[id],r=d.boss?(d.size===2&&id==='infernalwyrm'?34:28):d.size===0?12:d.size===1?15:22;
 return{id,def:d,x,y,hx:x,hy:y,hp:d.hp,mhp:d.hp,r,alive:true,state:'idle',cd:0,wt:rnd(0,3),wx:x,wy:y,status:{},respawn:0,hitT:0,agro:false,ph:Math.random(),fl:1,debuff:null}}
function loadMap(id,tx,ty,silent){
 const def=MAPS[id];G.id=id;G.def=def;G.W=def.w;G.H=def.h;
 if(!G.mapCache[id]){const tiles=genTiles(def);G.tiles=tiles;G.mapCache[id]={tiles,baked:bakeMap(def,tiles,def.w,def.h)}}
 G.tiles=G.mapCache[id].tiles;G.baked=G.mapCache[id].baked;
 G.mobs=[];G.drops=[];G.zones=[];G.fxs=[];G.projs=[];G.floats=[];
 me.map=id;me.x=tx*TS+16;me.y=ty*TS+16;me.target=null;me.dest=null;me.cast=null;
 if(def.spawns.length){const seen=floodReach(def.start),R=rng(def.seed+99);
  const ok=(x,y)=>seen[y*G.W+x]&&Math.hypot(x-def.start[0],y-def.start[1])>8&&def.warps.every(w=>Math.hypot(x-w.x,y-w.y)>7);
  for(const[mid,n]of def.spawns){const md=MOBS[mid];
   if(md.boss){let bx=Math.floor(G.W/2),by=Math.floor(G.H*.7),best=null,bd=1e9;for(let y=3;y<G.H-3;y++)for(let x=3;x<G.W-3;x++)if(seen[y*G.W+x]&&Math.hypot(x-bx,y-by)<bd){bd=Math.hypot(x-bx,y-by);best=[x,y]}if(best)G.mobs.push(spawnMob(mid,best[0]*TS+16,best[1]*TS+16));continue}
   let c=0,tries=0;while(c<n&&tries++<3000){const x=2+Math.floor(R()*(G.W-4)),y=2+Math.floor(R()*(G.H-4));if(!ok(x,y))continue;G.mobs.push(spawnMob(mid,x*TS+16,y*TS+16));c++}}}
 me.zoneT=0;if(!silent)uiMapChanged&&uiMapChanged()}
let uiMapChanged=null;

/* ---------- Player ---------- */
function newPlayer(name,look){return{name,look,job:'initiate',jobs:['initiate'],bl:1,bxp:0,jl:1,jxp:0,st:{str:1,agi:1,vit:1,int:1,dex:1,luk:1},stp:48,skp:0,skills:{},zeny:500,
 inv:[{id:'herb_red',q:10,ref:0,cards:[]},{id:'arrow_iron',q:100,ref:0,cards:[]}],eq:{head:null,weapon:{id:'iron_dirk',ref:0,cards:[]},shield:null,armor:{id:'cloth_tunic',ref:0,cards:[]},garment:null,shoes:null,acc1:null,acc2:null},stor:[],
 hp:1,sp:1,x:0,y:0,map:'town',save:{map:'town',x:24,y:26},q:{i:0,n:0},hot:new Array(9).fill(null),buffs:{},status:{},sit:false,target:null,dest:null,face:{x:0,y:1},atkCd:0,cd:{},cast:null,swing:0,dmgT:0,hidden:false,pt:'',kills:0,alive:true,moving:false,regenT:0,sregT:0,bubble:null,npcGoal:null,dropGoal:null,sh:0}}
function eqDef(slot){const it=me.eq[slot];return it?D(it):null}
function weaponType(){const w=me.eq.weapon;return w?D(w).wt:'fist'}
function calc(){
 const B={str:0,agi:0,vit:0,int:0,dex:0,luk:0,atk:0,matk:0,atkp:0,matkp:0,def:0,mdef:0,hit:0,flee:0,crit:0,aspd:0,maxhp:0,maxsp:0,maxhpp:0,maxspp:0,spd:0,castr:0,hpreg:0,spreg:0,wgt:0,disc:0,over:0,dexp:0,agip:0,race:{}};
 const add=b=>{if(!b)return;for(const k in b){if(k==='race'){for(const r in b.race)B.race[r]=(B.race[r]||0)+b.race[r]}else B[k]=(B[k]||0)+b[k]}};
 const wt=weaponType(),w=me.eq.weapon,wd=w?D(w):null;let eDef=0,eMdef=0,weight=0;
 for(const s of EQ_SLOTS){const it=me.eq[s];if(!it)continue;const d=D(it);weight+=d.w;eDef+=(d.def||0)+(d.slot!=='weapon'?it.ref:0);eMdef+=d.mdef||0;add(d.bonus);for(const c of it.cards)add(ITEMS[c].bonus)}
 for(const it of me.inv)weight+=D(it).w*it.q;
 const pre={wt};
 for(const id in me.skills){const s=SKILLS[id];if(s.t==='passive'&&s.bonus)add(s.bonus(me.skills[id],pre))}
 for(const k in me.buffs){const b=me.buffs[k];if(b.until>G.T&&BUFFS[k])add(BUFFS[k].mod(b.lv))}
 const S={};for(const k of STATS)S[k]=me.st[k]+B[k];
 S.dex=Math.floor(S.dex*(1+B.dexp/100));S.agi=Math.floor(S.agi*(1+B.agip/100));
 const bl=me.bl,J=JOBS[me.job],ranged=wt==='bow';
 const statAtk=ranged?S.dex+Math.floor(S.dex*S.dex/100)+Math.floor(S.str/5)+Math.floor(S.luk/5)+Math.floor(bl/4):S.str+Math.floor(S.str*S.str/100)+Math.floor(S.dex/5)+Math.floor(S.luk/5)+Math.floor(bl/4);
 let wAtk=0,wMatk=0;if(wd){const rb=wd.wlv>=2?3:2;wAtk=(wd.atk+w.ref*rb+(w.ref>=8?ri(0,4):0))*(1+B.atkp/100);wMatk=wd.matk||0}
 const am=ranged&&me.eq.ammo!==undefined?0:0;
 const vit=S.vit,intl=S.int;
 const maxhp=Math.floor((35+bl*J.hp)*(1+vit/100)*(1+B.maxhpp/100))+B.maxhp;
 const maxsp=Math.floor((10+bl*J.sp)*(1+intl/100)*(1+B.maxspp/100))+B.maxsp;
 const aspd=Math.min(190,(WPN_ASPD[wt]||150)+Math.floor(S.agi*.35+S.dex*.1)+B.aspd);
 const lim=2000+S.str*30+B.wgt;
 P={B,S,wt,ranged,statAtk,wAtk,wMatk,matkMin:intl+Math.pow(Math.floor(intl/7),2),matkMax:intl+Math.pow(Math.floor(intl/5),2),
  def:eDef+B.def,softdef:Math.floor(vit*.5)+Math.max(Math.floor(vit*.3),Math.floor(vit*vit/150)-1),mdef:eMdef+B.mdef,softmdef:intl+Math.floor(vit/5)+Math.floor(S.dex/5),
  hit:175+bl+S.dex+Math.floor(S.luk/3)+B.hit,flee:100+bl+S.agi+Math.floor(S.luk/5)+B.flee,crit:1+Math.floor(S.luk*.3)+B.crit,aspd,delay:(200-aspd)/50,
  maxhp,maxsp,weight,limit:lim,wpct:weight/lim*100,spd:150*(1+B.spd/100),castMul:Math.max(.1,(1-S.dex/150))*(1-B.castr/100),int:intl,bl,
  atkRange:WPN_RANGE[wt]};
 me.P=P;return P}

/* ---------- Items ---------- */
const stackable=d=>d.type==='use'||d.type==='etc'||d.type==='ammo'||d.type==='card';
function canCarry(w){return(P?P.weight:0)+w<=(P?P.limit:2000)}
function addItem(id,q,extra){q=q||1;const d=ITEMS[id];if(!d)return false;if(!canCarry(d.w*q)){toast('น้ำหนักเกิน! เก็บไม่ได้');return false}
 if(stackable(d)){const e=me.inv.find(i=>i.id===id);if(e){e.q+=q;calc();return true}me.inv.push({id,q,ref:0,cards:[]});calc();return true}
 for(let i=0;i<q;i++)me.inv.push(Object.assign({id,q:1,ref:0,cards:[]},extra||{}));calc();return true}
function removeItem(idx,q){const it=me.inv[idx];if(!it)return;it.q-=(q||1);if(it.q<=0)me.inv.splice(idx,1);calc()}
function countItem(id){return me.inv.filter(i=>i.id===id).reduce((a,b)=>a+b.q,0)}
function takeItem(id,q){let n=q;for(let i=me.inv.length-1;i>=0&&n>0;i--){if(me.inv[i].id===id){const t=Math.min(n,me.inv[i].q);me.inv[i].q-=t;n-=t;if(me.inv[i].q<=0)me.inv.splice(i,1)}}calc();return n===0}
function canEquip(d){if(me.bl<d.req)return'ต้องการเลเวล '+d.req;if(d.jobs&&!d.jobs.includes(me.job)&&!d.jobs.some(j=>me.jobs.includes(j)))return'อาชีพนี้สวมใส่ไม่ได้';if(d.slot==='weapon'&&!JOBS[me.job].w.includes(d.wt))return'อาชีพนี้ใช้อาวุธชนิดนี้ไม่ได้';if(d.slot==='shield'&&(me.job==='spellweaver'||me.job==='archmage'||me.job==='ranger'||me.job==='sharpshooter'))return'อาชีพนี้ใช้โล่ไม่ได้';return null}
function equipItem(idx){const it=me.inv[idx];if(!it)return;const d=D(it);if(!d.slot){return}const err=canEquip(d);if(err){toast(err);return}
 let slot=d.slot;if(slot==='acc')slot=!me.eq.acc1?'acc1':!me.eq.acc2?'acc2':'acc1';
 me.inv.splice(idx,1);const old=me.eq[slot];me.eq[slot]=it;if(old)me.inv.push(old);calc();me.hp=Math.min(me.hp,P.maxhp);me.sp=Math.min(me.sp,P.maxsp);uiDirty()}
function unequip(slot){const it=me.eq[slot];if(!it)return;me.eq[slot]=null;me.inv.push(it);calc();me.hp=Math.min(me.hp,P.maxhp);me.sp=Math.min(me.sp,P.maxsp);uiDirty()}
const REFINE_RATE={w1:[100,100,100,100,100,100,100,60,40,19],w2:[100,100,100,100,100,100,60,50,20,10],a:[100,100,100,100,60,40,40,19,10,5]};
function refineInfo(it){const d=D(it);if(!d.slot||d.slot==='acc'||it.ref>=10)return null;const wp=d.slot==='weapon';const kind=wp?(d.wlv>=2?'w2':'w1'):'a';return{rate:REFINE_RATE[kind][it.ref],ore:wp?(d.wlv>=2?'ore_w2':'ore_w'):'ore_a',cost:200*(it.ref+1)}}
function refineItem(it){const inf=refineInfo(it);if(!inf)return{ok:false,msg:'ตีบวกไม่ได้'};if(countItem(inf.ore)<1)return{ok:false,msg:'ไม่มี '+ITEMS[inf.ore].n};if(me.zeny<inf.cost)return{ok:false,msg:'Crowns ไม่พอ'};
 takeItem(inf.ore,1);me.zeny-=inf.cost;if(Math.random()*100<inf.rate){it.ref++;calc();return{ok:true,msg:'ตีบวกสำเร็จ! +'+it.ref}}
 // failure destroys
 for(const s of EQ_SLOTS)if(me.eq[s]===it)me.eq[s]=null;const i=me.inv.indexOf(it);if(i>=0)me.inv.splice(i,1);calc();return{ok:false,destroyed:true,msg:'ตีบวกล้มเหลว ไอเทมแตกสลาย!'}}
function socketTargets(card){const d=ITEMS[card.id];const out=[];const chk=(it,where,key)=>{const dd=D(it);if(!dd.slots||it.cards.length>=dd.slots)return;const sl=dd.slot==='acc'?'acc':dd.slot;if(sl===d.cs)out.push({it,where,key})};
 EQ_SLOTS.forEach(s=>{if(me.eq[s])chk(me.eq[s],'eq',s)});me.inv.forEach((it,i)=>{if(D(it).slot)chk(it,'inv',i)});return out}
function socketCard(cardIdx,target){const c=me.inv[cardIdx];if(!c||target.it.cards.length>=D(target.it).slots)return;target.it.cards.push(c.id);removeItem(cardIdx,1);calc()}
function sellPrice(it){const d=D(it);return Math.floor(d.price/2*(1+(P.B.over||0)/100))}
function buyPrice(id){return Math.max(1,Math.floor(ITEMS[id].price*(1-(P.B.disc||0)/100)))}
function itemName(it){const d=D(it);return(it.ref?'+'+it.ref+' ':'')+d.n+(it.cards&&it.cards.length?' ['+it.cards.length+']':'')}

/* ---------- Experience / Level / Job ---------- */
function gainExp(b,j){me.bxp+=b;me.jxp+=j;let up=false;
 while(me.bl<MAXBASE&&me.bxp>=baseNeed(me.bl)){me.bxp-=baseNeed(me.bl);me.bl++;me.stp+=Math.floor(me.bl/5)+3;up=true}
 if(me.bl>=MAXBASE)me.bxp=Math.min(me.bxp,baseNeed(me.bl)-1);
 const J=JOBS[me.job];let jup=false;
 while(me.jl<J.maxJ&&me.jxp>=jobNeed(me.jl)){me.jxp-=jobNeed(me.jl);me.jl++;me.skp++;jup=true}
 if(me.jl>=J.maxJ)me.jxp=Math.min(me.jxp,jobNeed(me.jl)-1);
 if(up){calc();me.hp=P.maxhp;me.sp=P.maxsp;sprFx('levelup',me.x,me.y-24,130,.9);toast('⬆ Base Level '+me.bl+'!');uiChat('🎉 Base Level '+me.bl+'  (+'+(Math.floor(me.bl/5)+3)+' แต้มสเตตัส)','#ffd24a');[523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.15),i*90));netChat({ch:'sys',t:me.name+' เลเวลอัปเป็น '+me.bl+'!'})}
 if(jup){toast('⬆ Job Level '+me.jl+'  (+แต้มสกิล)');uiChat('Job Level '+me.jl,'#8fd0ff');beep(700,.15)}
 calc();uiDirty()}
function raiseStat(k){const c=statCost(me.st[k]);if(me.stp<c)return;me.stp-=c;me.st[k]++;calc();uiDirty()}
function skillAvail(id){const s=SKILLS[id];return me.jobs.includes(s.job)}
function canLearn(id){const s=SKILLS[id],lv=me.skills[id]||0;if(!skillAvail(id)||me.skp<1||lv>=s.max)return false;return s.req.every(([r,l])=>(me.skills[r]||0)>=l)}
function learnSkill(id){if(!canLearn(id))return;me.skills[id]=(me.skills[id]||0)+1;me.skp--;calc();uiDirty()}
function jobChangeOptions(){const J=JOBS[me.job];if(J.tier===0)return me.jl>=10?J.next:[];if(J.tier===1)return me.jl>=20?J.next:[];return[]}
function changeJob(to){if(!jobChangeOptions().includes(to))return false;me.job=to;me.jobs.push(to);me.jl=1;me.jxp=0;
 const w=me.eq.weapon;if(w&&!JOBS[to].w.includes(D(w).wt))unequip('weapon');
 if(me.eq.shield&&['spellweaver','archmage','ranger','sharpshooter'].includes(to))unequip('shield');
 calc();me.hp=P.maxhp;me.sp=P.maxsp;sprFx('levelup',me.x,me.y-24,150,1);uiChat('✨ เปลี่ยนอาชีพเป็น '+JOBS[to].n,'#ffd24a');uiDirty();saveGame();return true}

/* ---------- Status effects / buffs ---------- */
function hasStatus(k){return me.status[k]&&me.status[k]>G.T}
function addStatus(k,dur,src){if(G.god)return;let resist=0;const S=P.S;if(k==='poison'||k==='stun'||k==='freeze')resist=S.vit*.4;else resist=S.int*.4;resist+=S.luk*.2;
 if(src&&Math.random()*100<resist)return;me.status[k]=G.T+dur/1000;sprFx('stun',me.x,me.y-30,40,.5);uiChat('สถานะ: '+STATUS_TH[k],STATUS_COL[k])}
function clearStatus(){me.status={}}
function mobHasStatus(m,k){return m.status[k]&&m.status[k]>G.T}
function addMobStatus(m,k,dur,chance){if(m.def.boss)return;if(Math.random()*100<chance){m.status[k]=G.T+dur/1000;sprFx('stun',m.x,m.y-m.r-18,40,.5)}}
function applyBuff(k,lv,dur,extra){me.buffs[k]=Object.assign({until:G.T+dur/1000,lv},extra||{});calc();uiDirty()}

/* ---------- Damage ---------- */
const eleIdx=e=>ELE.indexOf(e);
function physDamage(m,mult,o){o=o||{};
 const flee=m.def.flee,hitCh=clamp(80+P.hit-flee,5,95);
 const crit=o.canCrit&&Math.random()*100<P.crit;
 if(!crit&&!o.noMiss&&Math.random()*100>hitCh)return{miss:true};
 const w=me.eq.weapon,wd=w?D(w):null;
 let ele=o.ele||(wd&&wd.ele)||o.ammoEle||'neutral';
 let atk=P.statAtk+P.B.atk+P.wAtk*rnd(.9,1.1)+(o.ammoAtk||0);
 atk*=mult/100;
 atk*=(SIZE_MOD[P.wt]||SIZE_MOD.fist)[m.def.size]/100;
 const em=ELT[ele][eleIdx(m.def.ele)]/100;atk*=em;atk*=1+(P.B.race[m.def.race]||0)/100;
 if(crit)atk*=1.4;else{const d=m.def.def*(m.debuff&&m.debuff.until>G.T?1+m.debuff.def:1);atk=atk*(4000+d)/(4000+d*10)-d*.5}
 return{dmg:em===0?0:Math.max(1,Math.round(atk)),crit,ele}}
function magicDamage(m,mult,ele){let a=rnd(P.matkMin,P.matkMax)*(1+P.B.matkp/100)+P.B.matk+P.wMatk;a*=mult/100;const em=ELT[ele||'neutral'][eleIdx(m.def.ele)]/100;a*=em;a*=1+(P.B.race[m.def.race]||0)/100;
 const md=m.def.mdef;a=a*(1000+md)/(1000+md*10)-md*.5;return{dmg:em===0?0:Math.max(1,Math.round(a)),ele:ele||'neutral'}}
function dealToMob(m,res,tag){if(!m.alive)return;if(res.miss){flt(m.x,m.y-m.r-8,'MISS','#c0c0c0');return}
 const col=res.crit?'#ffd24a':res.ele&&res.ele!=='neutral'?ELE_COL[res.ele]:'#fff';
 m.hp-=res.dmg;m.hitT=.15;flt(m.x,m.y-m.r-8,(res.crit?'✦':'')+res.dmg,col,res.crit);
 if(!m.def.boss||true){m.agro=true;if(m.state!=='chase')m.state='chase'}
 for(const o of G.mobs)if(o!==m&&o.alive&&o.def.mode==='h'&&o.state==='idle'&&Math.hypot(o.x-m.x,o.y-m.y)<220){o.agro=true;o.state='chase'}
 if(mobHasStatus(m,'sleep'))delete m.status.sleep;
 if(me.hidden)setHidden(false);
 if(m.hp<=0)killMob(m)}
function setHidden(v){me.hidden=v;if(!v){delete me.buffs.hide;delete me.buffs.cloak}calc();}
function mobAttack(m){
 const hitCh=clamp(80+m.def.hit-P.flee,5,95);
 if(Math.random()*100>hitCh){flt(me.x,me.y-34,'MISS','#c0c0c0');return}
 let dm=rnd(m.def.atk[0],m.def.atk[1]);dm=dm*(4000+P.def)/(4000+P.def*10)-P.softdef;dm=Math.max(1,Math.round(dm));
 if(G.god)dm=0;
 const ky=me.buffs.kyrie;if(ky&&ky.until>G.T&&ky.shield>0){const ab=Math.min(ky.shield,dm);ky.shield-=ab;dm-=ab;flt(me.x,me.y-44,'ABSORB','#ffe27a');if(ky.shield<=0)delete me.buffs.kyrie}
 me.hp-=dm;me.dmgT=.2;me.lastDmg=G.T;if(dm>0)flt(me.x,me.y-34,'-'+dm,'#ff5a5a');beep(110,.08,.03);
 if(me.sit&&dm>0)me.sit=false;
 if(m.def.ele==='fire'||m.def.rng>100)sprFx('hit',me.x,me.y-8,36,.25);
 if(m.def.st&&dm>0)if(Math.random()*100<m.def.st.c)addStatus(m.def.st.k,m.def.st.d,true);
 if(me.cast&&dm>0&&Math.random()<.5){me.cast=null;toast('การร่ายถูกขัดจังหวะ')}
 if(me.hp<=0){me.hp=0;die()}}
function die(){me.alive=false;me.target=null;me.dest=null;me.cast=null;me.buffs={};me.status={};me.hidden=false;uiShowDeath(true);const loss=Math.floor(baseNeed(me.bl)*.01);me.bxp=Math.max(0,me.bxp-loss);uiChat('💀 พ่ายแพ้ (เสีย EXP '+loss+')','#ff7777');
 setTimeout(()=>{const s=me.save;loadMap(s.map,s.x,s.y);calc();me.hp=Math.max(1,Math.floor(P.maxhp*.5));me.sp=Math.floor(P.maxsp*.5);me.alive=true;uiShowDeath(false)},3000)}
function killMob(m){m.alive=false;m.respawn=G.T+(m.def.boss?120:rnd(8,14));sprFx('puff',m.x,m.y,m.r*3.6,.5);
 const d=m.def,lvd=me.bl-d.lv;let pen=1;if(lvd>12)pen=Math.max(.2,1-(lvd-12)*.06);
 let b=Math.floor(d.exp*RATES.base*pen),j=Math.floor(d.jexp*RATES.job*pen);
 // party share
 let mem=[];if(me.pt)for(const p of G.peers.values())if(p.pt===me.pt&&p.map===G.id&&Math.hypot(p.x-me.x,p.y-me.y)<700)mem.push(p.uid);
 if(mem.length){const n=mem.length+1,f=(1+.2*(n-1))/n;const sb=Math.floor(b*f),sj=Math.floor(j*f);if(G.room)G.room.emit('party',{uid:G.UID,k:'exp',to:mem,b:sb,j:sj});b=sb;j=sj}
 gainExp(b,j);flt(m.x,m.y-m.r-20,'+'+b+' EXP','#8be9ff');me.kills++;
 if(d.mvp){gainExp(d.mvp*RATES.base,0);uiChat('★ MVP! '+d.n+' ถูกปราบ (+'+d.mvp*RATES.base+' EXP)','#ffd24a');toast('★ MVP: '+d.n);netChat({ch:'sys',t:me.name+' ปราบ MVP '+d.n+'!'});
  for(const[id,r]of d.mvpDrops||[]){if(Math.random()*10000<r){dropItem(id,1,m.x+rnd(-30,30),m.y+rnd(-30,30));break}}}
 for(const[id,r]of d.drops){const isCard=ITEMS[id].type==='card',mul=isCard?RATES.card:RATES.drop;if(Math.random()*10000<r*mul){dropItem(id,id.startsWith('arrow')?ri(5,15):1,m.x+rnd(-24,24),m.y+rnd(-24,24))}}
 const zr=Math.floor(d.lv*rnd(1.5,3)*RATES.drop);if(zr>0)dropItem('__zeny',zr,m.x+rnd(-20,20),m.y+rnd(-20,20));
 const q=QUESTS[me.q.i];if(q&&q.t===m.id&&me.q.n<q.n){me.q.n++;if(me.q.n>=q.n)toast('✅ เควสต์สำเร็จ! กลับไปหา Clerk Lyra')}
 if(me.target===m)me.target=null;beep(180,.12);uiDirty()}
function dropItem(id,q,x,y){G.drops.push({id,q,x,y,t:G.T,until:G.T+90})}
function pickup(dr){const i=G.drops.indexOf(dr);if(i<0)return;
 if(dr.id==='__zeny'){me.zeny+=dr.q;G.drops.splice(i,1);flt(me.x,me.y-30,'+'+dr.q+' cr','#ffd24a');beep(900,.05);uiDirty();return}
 if(addItem(dr.id,dr.q)){G.drops.splice(i,1);flt(me.x,me.y-30,'+'+ITEMS[dr.id].n,'#fff');uiChat('เก็บ '+ITEMS[dr.id].n+(dr.q>1?' ×'+dr.q:''),'#c8d0dc');beep(700,.05);uiDirty()}}

/* ---------- Skills ---------- */
function useSkill(id){
 if(!me.alive||me.sit&&false)return;const s=SKILLS[id],lv=me.skills[id]||0;if(!s||!lv){toast('ยังไม่ได้เรียนสกิลนี้');return}if(s.t==='passive')return;
 if((me.cd[id]||0)>G.T)return;if(me.cast)return;
 if(hasStatus('silence')){toast('ถูกสถานะ Silence');return}if(hasStatus('stun')||hasStatus('freeze')||hasStatus('sleep'))return;
 if(P.wpct>=90){toast('น้ำหนักเกิน 90% ใช้สกิลไม่ได้');return}
 const off=s.t==='phys'||s.t==='magic';if(off&&G.def.safe){toast('ใช้สกิลโจมตีในเมืองไม่ได้');return}
 const cost=s.sp(lv);if(me.sp<cost){toast('SP ไม่พอ');return}
 if(s.cost&&me.zeny<s.cost(lv)){toast('Crowns ไม่พอ');return}
 if(s.ranged){if(P.wt!=='bow'){toast('ต้องถือธนู');return}if(!currentAmmo()){toast('ไม่มีลูกธนู');return}}
 let tgt=null,pos=null;
 if(s.tgt==='enemy'){tgt=me.target&&me.target.alive&&me.target.map===undefined?me.target:null;if(!tgt||!tgt.alive)tgt=nearestMob((s.rng||60)+40);if(!tgt){toast('ไม่มีเป้าหมาย');return}
  if(dist(tgt,me)>(s.rng||60)+tgt.r+8){toast('ไกลเกินไป');return}me.target=tgt;pos={x:tgt.x,y:tgt.y}}
 else if(s.tgt==='ground'){let px=G.mx+G.cam.x,py=G.my+G.cam.y;const dd=Math.hypot(px-me.x,py-me.y);if(dd>s.rng){px=me.x+(px-me.x)/dd*s.rng;py=me.y+(py-me.y)/dd*s.rng}pos={x:px,y:py}}
 else pos={x:me.x,y:me.y};
 const ct=s.cast*P.castMul;
 if(ct>40){me.cast={id,lv,start:G.T,end:G.T+ct/1000,tgt,pos};me.dest=null;return}
 resolveSkill(id,lv,tgt,pos)}
/* travelling projectiles drawn from pixelfx sheets, impact effect plays on arrival */
const FXMULTI={meteor:'meteor1',thunder:'thunder1'};
const FXSHOT={ember:['pj_ember',460,8],frost:['pj_frost',520,8],gale:['pj_gale',1100,8],volley:['pj_arrow',760,2],sharparrow:['pj_arrow',1000,1],falcon:['pj_falcon',520,1],pulse:['pj_orb',420,1]};
G.vproj=[];
function fxShot(id,lv,tgt,s,size){const [sheet,sp,mx]=FXSHOT[id],n=(id==='ember'||id==='frost'||id==='gale')?Math.min(lv,mx):mx;
 for(let i=0;i<n;i++)setTimeout(()=>{if(G.id===undefined||!me)return;const fx=me.x,fy=me.y-18,tx=tgt.x,ty=tgt.y-16-(n>1?(i-(n-1)/2)*7:0);G.vproj.push({sheet,x:fx,y:fy,tx,ty,sp,t:0,map:G.id,imp:()=>sprFx(s.fx,tgt.x,tgt.y-6,i===n-1?size:size*.6,.7)})},i*(id==='ember'?120:90))}
function updVproj(dt){for(let i=G.vproj.length-1;i>=0;i--){const p=G.vproj[i];p.t+=dt;if(p.map!==G.id){G.vproj.splice(i,1);continue}const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy),st=p.sp*dt;p.ang=Math.atan2(dy,dx);if(d<=st){p.imp();G.vproj.splice(i,1)}else{p.x+=dx/d*st;p.y+=dy/d*st}}}
function drawStatusFx(k,x,y){const sh=FXN[k];if(!sh)return;const fr=Math.floor(G.T*(sh.fps||16))%sh.n,col=fr%sh.cols,row=(fr/sh.cols)|0;ctx.drawImage(sh.cv,col*sh.cw,row*sh.ch,sh.cw,sh.ch,x-sh.ox,y-sh.oy,sh.cw,sh.ch)}
function drawVproj(){for(const p of G.vproj){const sh=FXN[p.sheet];if(!sh)continue;const fr=Math.floor(p.t*(sh.fps||16))%sh.n,col=fr%sh.cols,row=(fr/sh.cols)|0;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.ang||0);ctx.drawImage(sh.cv,col*sh.cw,row*sh.ch,sh.cw,sh.ch,-sh.ox*1.1,-sh.oy*1.1,sh.cw*1.1,sh.ch*1.1);ctx.restore()}}
function allyFx(fx,r,sz,life){for(const p of G.peers.values())if(me.pt&&p.pt===me.pt&&p.map===G.id&&Math.hypot(p.x-me.x,p.y-me.y)<(r||180))sprFx(fx,p.x,p.y,sz,life,0,true)}
function nearestMob(r){let b=null,bd=r;for(const m of G.mobs){if(!m.alive)continue;const d=dist(m,me);if(d<bd){bd=d;b=m}}return b}
function currentAmmo(){return me.inv.find(i=>D(i).type==='ammo')}
function partyNear(r){const out=[];if(me.pt)for(const p of G.peers.values())if(p.pt===me.pt&&p.map===G.id&&Math.hypot(p.x-me.x,p.y-me.y)<(r||180))out.push(p.uid);return out}
function resolveSkill(id,lv,tgt,pos){
 const s=SKILLS[id];me.sp-=s.sp(lv);me.cd[id]=G.T+Math.max(s.cd,300)/1000*Math.max(.6,1-(P.aspd-150)/200);if(s.cost)me.zeny-=s.cost(lv);
 if(me.hidden&&s.t!=='buff'&&id!=='hide')setHidden(false);
 const near=partyNear(s.aoe||180);
 if(s.t==='heal'){const amt=Math.floor(s.amt(lv,P));me.hp=Math.min(P.maxhp,me.hp+amt);flt(me.x,me.y-34,'+'+amt,'#6dffa8');sprFx(s.fx,me.x,me.y,90,.8);if(s.tgt==='ally')allyFx(s.fx,s.aoe,90,.8);if(s.tgt==='ally'&&near.length&&G.room)G.room.emit('party',{uid:G.UID,k:'heal',to:near,amt})}
 else if(s.t==='buff'){const dur=s.dur(lv);const ex=s.buff==='kyrie'?{shield:150+lv*120}:null;applyBuff(s.buff,lv,dur,ex);sprFx(s.fx,me.x,me.y,100,.8);if(s.tgt==='ally')allyFx(s.fx,s.aoe,100,.8);if(id==='cloakb'||s.buff==='cloak')me.hidden=true;if(s.tgt==='ally'&&near.length&&G.room)G.room.emit('party',{uid:G.UID,k:'buff',to:near,buff:s.buff,lv,dur})}
 else if(s.t==='misc'){
  if(id==='taunt'){const m=tgt;m.agro=true;m.state='chase';m.debuff={def:.1+.05*lv,until:G.T+10+lv*2};sprFx(s.fx,m.x,m.y-m.r*.4,110,.9);flt(m.x,m.y-m.r-10,'TAUNT','#ff8a5a')}
  else if(id==='cure'){clearStatus();sprFx(s.fx,me.x,me.y,100,.9);uiChat('ล้างสถานะผิดปกติ','#6dffa8')}
  else if(id==='hide'){setHidden(!me.hidden);if(me.hidden){applyBuff('hide',lv,30000*lv);me.hidden=true}sprFx(s.fx,me.x,me.y,100,.7);calc()}
  else if(id==='sanct'){G.zones.push({x:pos.x,y:pos.y,r:s.aoe,until:G.T+4+lv*1.5,next:G.T,amt:60+40*lv});sprFx(s.fx,pos.x,pos.y,s.aoe*2.6,1.2)}}
 else{ // phys / magic offensive
  const aoe=s.aoe||0,cx=s.tgt==='enemy'?tgt.x:pos.x,cy=s.tgt==='enemy'?tgt.y:pos.y;
  let list=aoe?G.mobs.filter(m=>m.alive&&Math.hypot(m.x-cx,m.y-cy)<=aoe+m.r):(tgt?[tgt]:[]);
  const hits=s.hits?s.hits(lv):1,mult=s.dmg(lv),am=s.ranged?currentAmmo():null,ad=am?D(am):null;
  for(const m of list){let total=0;for(let h=0;h<hits;h++){setTimeout(()=>{if(!m.alive&&h>0)return;
    const res=s.t==='magic'?magicDamage(m,mult,s.ele||'neutral'):physDamage(m,mult,{ele:s.ele,ammoAtk:ad?ad.atk:0,ammoEle:ad&&ad.ele,noMiss:id==='sharparrow'||s.t==='phys'&&false});dealToMob(m,res)},h*110)}
   if(s.st){const c=s.st.c(lv);if(c>0)addMobStatus(m,s.st.k,s.st.d,c)}}
  if(s.ranged&&am){takeItem(am.id,1);if(!currentAmmo())toast('ลูกธนูหมด')}
  let size=aoe?aoe*2.6:120;const px=typeof PXFX!=='undefined'&&PXFX[id];if(aoe&&px&&px.r)size=aoe/px.r*150;
  if(FXMULTI[id]&&px&&PXFX[FXMULTI[id]]){const nh=s.hits?s.hits(lv):1;for(let i=0;i<nh;i++)setTimeout(()=>{if(!me)return;const a=Math.random()*6.283,rr=Math.sqrt(Math.random())*aoe*.75;sprFx('sk_'+FXMULTI[id],cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.8,150,.9)},i*(id==='meteor'?170:130))}
  else if(FXSHOT[id]&&tgt&&typeof PXFX!=='undefined'&&PXFX[FXSHOT[id][0]])fxShot(id,lv,tgt,s,size);else sprFx(s.fx,aoe?cx:cx,aoe?cy:cy-6,size,({meteor:1.1,thunder:.9,blizzard:1.1,rain:1.1,hammerfall:.95,falcon:.9,sharparrow:.8,sonic:.8})[id]||.7);
  if(!list.length&&aoe)flt(cx,cy-10,'—','#888')}
 beep(300+Math.random()*200,.1,.04);uiDirty()}
function attackStep(dt){
 const t=me.target;if(!t||!t.alive||G.def.safe||me.cast||hasStatus('stun')||hasStatus('freeze')||hasStatus('sleep'))return;
 const d=dist(t,me);if(d>P.atkRange+t.r)return;if(me.atkCd>0||P.wpct>=90)return;
 if(P.ranged){const am=currentAmmo();if(!am){if(!me._noAmmo){toast('ไม่มีลูกธนู');me._noAmmo=true}return}me._noAmmo=false}
 me.atkCd=P.delay;me.swing=.22;me.face={x:(t.x-me.x)/(d||1),y:(t.y-me.y)/(d||1)};
 const doHit=()=>{let ammo=null;if(P.ranged){ammo=currentAmmo();if(!ammo)return;takeItem(ammo.id,1)}
  const ad=ammo?D(ammo):null;const res=physDamage(t,100,{canCrit:true,ammoAtk:ad?ad.atk:0,ammoEle:ad&&ad.ele});
  if(P.ranged){G.projs.push({x:me.x,y:me.y-10,t,res,ang:0,sp:560,kind:'arrow'})}else{sprFx('hit',t.x,t.y-4,38,.22);dealToMob(t,res)}};
 doHit();
 const ds=me.skills.doublestrike;if(ds&&P.wt==='dagger'&&Math.random()*100<5*ds&&t.alive)setTimeout(()=>{if(t.alive)doHit()},120);
 beep(220,.05,.02)}

/* ---------- Update ---------- */
function update(dt){
 G.T+=dt;const T=G.T;calc();if(!me.alive){updFx(dt);return}
 // timers
 for(const k in me.buffs)if(me.buffs[k].until<=T){delete me.buffs[k];if(k==='hide'||k==='cloak')me.hidden=false;G.dirty=true}
 for(const k in me.status)if(me.status[k]<=T)delete me.status[k];
 me.atkCd-=dt;me.swing-=dt;me.dmgT-=dt;
 if(me.bubble&&me.bubble.until<T)me.bubble=null;
 const disabled=hasStatus('stun')||hasStatus('freeze')||hasStatus('sleep');
 // movement
 const K=G.keys;let ix=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0),iy=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0);
 let sp=P.spd*G.spdMul*(hasStatus('slow')?.5:1),dir=null,moved=0;
 if(disabled){ix=iy=0}
 if(ix||iy){const l=Math.hypot(ix,iy);dir={x:ix/l,y:iy/l};me.dest=null;me.npcGoal=null;me.dropGoal=null;if(me.sit)me.sit=false;if(me.cast){me.cast=null;toast('ยกเลิกการร่าย')}}
 else if(!disabled&&!me.cast&&!me.sit){
  if(me.target&&me.target.alive&&!G.def.safe){const d=dist(me.target,me);if(d>P.atkRange+me.target.r-6)dir={x:(me.target.x-me.x)/d,y:(me.target.y-me.y)/d}}
  else if(me.dest){const d=Math.hypot(me.dest.x-me.x,me.dest.y-me.y);if(d<6)me.dest=null;else dir={x:(me.dest.x-me.x)/d,y:(me.dest.y-me.y)/d}}}
 if(dir&&me.target&&!G.def.safe&&me.target.alive&&!(ix||iy)){me.face=dir}else if(dir)me.face=dir;
 if(dir&&!disabled){moved=mv(me,dir.x*sp*dt,dir.y*sp*dt,9);if(me.dest&&!ix&&!iy){me.stuck=(me.stuck||0)+(moved<sp*dt*.2?dt:-(me.stuck||0));if(me.stuck>.5){me.dest=null;me.stuck=0}}}
 me.moving=moved>.05;
 if(me.npcGoal&&Math.hypot(me.npcGoal.x*TS+16-me.x,me.npcGoal.y*TS+16-me.y)<70){const n=me.npcGoal;me.npcGoal=null;me.dest=null;openNpc(n)}
 if(me.dropGoal){const dr=me.dropGoal;if(!G.drops.includes(dr))me.dropGoal=null;else if(Math.hypot(dr.x-me.x,dr.y-me.y)<26){me.dropGoal=null;pickup(dr)}}
 // cast
 if(me.cast){if(T>=me.cast.end){const c=me.cast;me.cast=null;if(c.tgt&&!c.tgt.alive)toast('เป้าหมายหายไป');else resolveSkill(c.id,c.lv,c.tgt,c.pos)}}
 // auto loot
 if(G.autoLoot)for(const dr of G.drops.slice()){if(Math.hypot(dr.x-me.x,dr.y-me.y)<22&&(dr.id==='__zeny'||canCarry(ITEMS[dr.id].w*dr.q)))pickup(dr)}
 for(let i=G.drops.length-1;i>=0;i--)if(G.drops[i].until<T)G.drops.splice(i,1);
 attackStep(dt);
 // regen
 const inTown=G.def.safe;me.regenT+=dt;me.sregT+=dt;const mul=me.sit?2:1,rsp=inTown?3:1;
 if(me.regenT>=6/rsp){me.regenT=0;if(P.wpct<50)me.hp=Math.min(P.maxhp,me.hp+(1+Math.floor(P.S.vit/5)+Math.floor(P.maxhp/200)+P.B.hpreg)*mul)}
 if(me.sregT>=8/rsp){me.sregT=0;if(P.wpct<50)me.sp=Math.min(P.maxsp,me.sp+(1+Math.floor(P.S.int/6)+Math.floor(P.maxsp/100)+P.B.spreg)*mul)}
 if(hasStatus('poison')){me._pt=(me._pt||0)+dt;if(me._pt>=1){me._pt=0;const d=Math.max(1,Math.floor(P.maxhp*.01));if(me.hp>d+1&&!G.god){me.hp-=d;flt(me.x,me.y-30,'-'+d,'#b265e0')}}}
 // sit regen to be a bit faster visually
 // zones
 for(let i=G.zones.length-1;i>=0;i--){const z=G.zones[i];if(z.until<T){G.zones.splice(i,1);continue}
  if(T>=z.next){z.next=T+1;if(Math.hypot(me.x-z.x,me.y-z.y)<z.r){const a=Math.floor(z.amt);me.hp=Math.min(P.maxhp,me.hp+a);flt(me.x,me.y-34,'+'+a,'#6dffa8')}}}
 // projectiles
 for(let i=G.projs.length-1;i>=0;i--){const p=G.projs[i],t=p.t;if(!t.alive){G.projs.splice(i,1);continue}const d=dist(p,t),st=p.sp*dt;
  if(d<=st+t.r){dealToMob(t,p.res);sprFx('hit',t.x,t.y-4,38,.22);G.projs.splice(i,1)}else{p.ang=Math.atan2(t.y-p.y,t.x-p.x);p.x+=(t.x-p.x)/d*st;p.y+=(t.y-p.y)/d*st}}
 // mobs
 updMobs(dt);
 // warps
 for(const w of G.def.warps){if(Math.hypot(w.x*TS+16-me.x,w.y*TS+16-me.y)<24){const to=MAPS[w.to];loadMap(w.to,w.tx,w.ty);toast('→ '+to.th);netPresenceNow();saveGame();break}}
 updFx(dt);if(window.sysUpdate)sysUpdate(dt);
 // camera
 G.cam.x=G.W*TS<vw?(G.W*TS-vw)/2:clamp(me.x-vw/2,0,G.W*TS-vw);G.cam.y=G.H*TS<vh?(G.H*TS-vh)/2:clamp(me.y-vh/2,0,G.H*TS-vh);
 // peers smoothing
 for(const p of G.peers.values()){const k=Math.min(1,dt*8),ex=p.x-p.dx,ey=p.y-p.dy;p.mv=Math.hypot(ex,ey)>3;if(p.mv){p.dir=Math.abs(ey)>Math.abs(ex)?(ey>0?'d':'u'):'s';if(Math.abs(ex)>1)p.flip=ex<0}p.dx+=ex*k;p.dy+=ey*k}
 // presence
 G.presT=(G.presT||0)-dt;if(G.presT<=0)netPresence();
 G.saveT=(G.saveT||0)-dt;if(G.saveT<=0){G.saveT=8;saveGame()}
 uiTick(dt)}
function updFx(dt){updVproj(dt);for(let i=G.fxs.length-1;i>=0;i--){G.fxs[i].t+=dt;if(G.fxs[i].t>G.fxs[i].life)G.fxs.splice(i,1)}for(let i=G.floats.length-1;i>=0;i--){G.floats[i].t+=dt;if(G.floats[i].t>1.1)G.floats.splice(i,1)}}
function updMobs(dt){const T=G.T;
 for(const m of G.mobs){
  if(!m.alive){if(T>=m.respawn){m.alive=true;m.hp=m.mhp;m.x=m.hx;m.y=m.hy;m.state='idle';m.agro=false;m.status={};m.debuff=null}continue}
  m.cd-=dt;m.hitT-=dt;const d=dist(m,me),stunned=mobHasStatus(m,'stun')||mobHasStatus(m,'freeze')||mobHasStatus(m,'sleep');
  if(mobHasStatus(m,'poison')){m._pt=(m._pt||0)+dt;if(m._pt>=1){m._pt=0;const pd=Math.max(1,Math.floor(m.mhp*.02));m.hp-=pd;flt(m.x,m.y-m.r-6,pd,'#b265e0');if(m.hp<=0){killMob(m);continue}}}
  if(stunned)continue;
  const msp=m.def.spd*(mobHasStatus(m,'slow')?.45:1),far=Math.hypot(m.x-m.hx,m.y-m.hy),seeMe=me.alive&&(!me.hidden||m.def.boss);
  if(m.state==='chase'&&Math.abs(me.x-m.x)>4)m.fl=me.x<m.x?-1:1;else if(m.state==='idle'&&Math.abs(m.wx-m.x)>4)m.fl=m.wx<m.x?-1:1;
  if(m.state==='idle'){
   if(m.def.mode==='a'&&seeMe&&d<m.def.sight&&!G.def.safe)m.state='chase';
   else{m.wt-=dt;if(m.wt<=0){m.wt=rnd(2,5);const a=rnd(0,6.28),r=rnd(10,80);m.wx=m.hx+Math.cos(a)*r;m.wy=m.hy+Math.sin(a)*r}const wd=Math.hypot(m.wx-m.x,m.wy-m.y);if(wd>4)mv(m,(m.wx-m.x)/wd*msp*.35*dt,(m.wy-m.y)/wd*msp*.35*dt,m.r*.6)}}
  else if(m.state==='chase'){
   if(!seeMe||far>(m.def.boss?700:480)||d>m.def.sight*3){m.state='return';m.agro=false}
   else{const range=m.def.rng+9+m.r*.4;
    if(d>range){mv(m,(me.x-m.x)/d*msp*dt,(me.y-m.y)/d*msp*dt,m.r*.6)}
    else if(m.cd<=0){m.cd=m.def.boss?1.2:1.4+Math.random()*.3;mobAttack(m);if(!me.alive)return}}}
  else if(m.state==='return'){const wd=Math.hypot(m.hx-m.x,m.hy-m.y);if(wd<8)m.state='idle';else mv(m,(m.hx-m.x)/wd*msp*1.4*dt,(m.hy-m.y)/wd*msp*1.4*dt,m.r*.6);m.hp=Math.min(m.mhp,m.hp+m.mhp*.1*dt)}}}

/* ---------- Effects ---------- */
function beep(f,d,v){try{if(!beep.a)beep.a=new(window.AudioContext||window.webkitAudioContext)();const a=beep.a,o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.type='triangle';g.gain.value=v||.03;g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}}
function flt(x,y,txt,col,big){G.floats.push({x,y,txt:String(txt),col,t:0,big})}
function sprFx(s,x,y,sz,life,rot,local){if(typeof PXFX!=='undefined'&&String(s).startsWith('sk_')&&PXFX[String(s).slice(3)])life=PXFX[String(s).slice(3)].dur;G.fxs.push({s,x,y,sz,rot:rot||0,t:0,life});if(!local&&G.room&&(['heal','impact','shock','sweep','buff','bolt_fire','bolt_ice','bolt_wind','bolt_holy','burst','meteor','thunder','blizzard','arrow_hit','rain','falcon','rune','holy','poison','levelup','puff'].includes(s)||String(s).startsWith('sk_')))G.room.emit('fx',{uid:G.UID,s,map:G.id,x:Math.round(x),y:Math.round(y),sz,life,rot:rot||0})}
function drawFx(f){const sh=FXN[f.s];if(!sh)return;const p=f.t/f.life,fr=Math.min(sh.n-1,Math.floor(p*sh.n));ctx.save();ctx.translate(f.x,f.y);if(f.rot)ctx.rotate(f.rot);if(sh.add)ctx.globalCompositeOperation='lighter';if(sh.px){const s=clamp(f.sz/150,.7,2.2),col=fr%sh.cols,row=(fr/sh.cols)|0;ctx.drawImage(sh.cv,col*sh.cw,row*sh.ch,sh.cw,sh.ch,-sh.ox*s,(-sh.oy+22)*s,sh.cw*s,sh.ch*s);ctx.restore();return}const cw=sh.cw||32;ctx.drawImage(sh.cv,fr*cw,0,cw,cw,-f.sz/2,-f.sz/2,f.sz,f.sz);ctx.restore()}

/* ---------- Rendering ---------- */
function rrect(x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h)}
function plate(txt,x,y,col,sub){ctx.font='600 11px Kanit,system-ui,sans-serif';const w=ctx.measureText(txt).width+12;ctx.fillStyle='rgba(18,12,26,.78)';rrect(x-w/2,y-9,w,16,6);ctx.fill();ctx.strokeStyle='rgba(201,162,74,.7)';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y)}
function meSpec(){const e=me.eq;return lookSpec({job:me.job,wt:weaponType(),hs:me.look.hs,hc:me.look.hc,hg:e.head?D(e.head).hg:null,sh:!!e.shield,skin:me.look.skin})}
function drawPlayer(x,y,spec,anim,f,dir,flip,name,hp,mhp,isMe,extra){
 ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(x,y+12,12,5,0,0,7);ctx.fill();
 const sh=charSheet(spec),row=(dir==='d'?0:dir==='u'?1:2)*3+(anim==='i'?0:anim==='w'?1:2);
 ctx.save();ctx.translate(x,y-64);if(flip)ctx.scale(-1,1);ctx.drawImage(sh,f*164,row*164,164,164,-42,0,84,84);ctx.restore();
 plate(name,x,y-60,isMe?'#ffe27a':'#a8e8ff');
 if(mhp){ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(x-17,y-55,34,5);ctx.fillStyle=isMe?'#58d86a':'#5ac8fa';ctx.fillRect(x-16,y-54,32*clamp(hp/mhp,0,1),3)}
 if(extra&&extra.bubble){const b=extra.bubble;ctx.font='500 12px Kanit,system-ui,sans-serif';const w=Math.min(220,ctx.measureText(b.t).width+14);ctx.fillStyle='rgba(250,244,230,.95)';rrect(x-w/2,y-104,w,20,6);ctx.fill();ctx.fillStyle='#2a2030';ctx.textAlign='center';ctx.fillText(b.t.slice(0,32),x,y-94)}}
function render(){
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.fillStyle='#0b0814';ctx.fillRect(0,0,vw,vh);
 const cx=Math.round(G.cam.x),cy=Math.round(G.cam.y);ctx.save();ctx.translate(-cx,-cy);
 ctx.drawImage(G.baked.cv,0,0);
 const vis=(x,y,m)=>x>cx-(m||70)&&x<cx+vw+(m||70)&&y>cy-(m||70)&&y<cy+vh+(m||70);
 // zones, warps
 for(const z of G.zones){const zs=FXN.sanct_z,f=zs?{s:'sanct_z',x:z.x,y:z.y-22,sz:z.r/zs.r*150,t:(G.T*.9)%1,life:1}:{s:'rune',x:z.x,y:z.y,sz:z.r*2.6,t:(G.T*.9)%1,life:1};drawFx(f)}
 for(const w of G.def.warps){const x=w.x*TS+16,y=w.y*TS+16;if(vis(x,y)){drawFx({s:'warp',x,y:y-4,sz:84,t:(G.T*.8)%1,life:1});plate(MAPS[w.to].th,x,y-40,'#bfe4ff')}}
 // drops
 for(const dr of G.drops){if(!vis(dr.x,dr.y))continue;const bob=Math.sin(G.T*4+dr.x)*2;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(dr.x,dr.y+8,8,3,0,0,7);ctx.fill();
  const url=dr.id==='__zeny'?iconURL(['coin','#ffd24a']):itemIcon(dr.id);let im=G.imgCache[url];if(!im){im=new Image();im.src=url;G.imgCache[url]=im}if(im.complete)ctx.drawImage(im,dr.x-12,dr.y-18+bob,24,24);
  if(dr.q>1&&dr.id==='__zeny'||dr.q>1){ctx.font='700 10px Kanit,sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(dr.q,dr.x+8,dr.y+10)}}
 const list=[];
 for(const n of NPCS)if(n.map===G.id){const x=n.x*TS+16,y=n.y*TS+16;if(vis(x,y))list.push({y,f:()=>{const sh=npcSheet(n),fr=Math.floor(G.T*2.2)%4;ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(x,y+12,12,5,0,0,7);ctx.fill();ctx.drawImage(sh,fr*164,0,164,164,x-42,y-64,84,84);plate(n.th,x,y-60,'#8dffc0');
  if(n.id==='quest'){const q=QUESTS[me.q.i],rdy=q&&me.q.n>=q.n;ctx.font='700 20px Kanit,sans-serif';ctx.fillStyle=rdy?'#ffd24a':'#fff';ctx.fillText(rdy?'!':q?'?':'',x,y-66+Math.sin(G.T*4)*2)}}})}
 for(const m of G.mobs)if(m.alive&&vis(m.x,m.y,100))list.push({y:m.y,f:()=>{const sh=MSH[m.def.spr],sz=MSZ[m.def.spr],fr=Math.floor(G.T*6+m.ph*4)%4,r=m.r;
  ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(m.x,m.y+r*.7,r*.95,r*.4,0,0,7);ctx.fill();
  ctx.globalAlpha=m.hitT>0?.55:1;ctx.save();ctx.translate(m.x,m.y+r*.7-.88*sz);ctx.scale(m.fl,1);ctx.drawImage(sh.cv,fr*sh.cw,0,sh.cw,sh.cw,-sz/2,0,sz,sz);ctx.restore();ctx.globalAlpha=1;
  if(mobHasStatus(m,'freeze')){ctx.fillStyle='rgba(150,230,255,.45)';ctx.fillRect(m.x-r,m.y-r,r*2,r*2)}
  if(me.target===m){ctx.strokeStyle='#ff5a5a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y+r*.7,r+4,r*.55,0,0,7);ctx.stroke()}
  if(m.hp<m.mhp||me.target===m){const w=Math.max(30,r*2);ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(m.x-w/2-1,m.y-.9*sz+6,w+2,6);ctx.fillStyle=m.def.boss?'#ff9a2a':'#e0463d';ctx.fillRect(m.x-w/2,m.y-.9*sz+7,w*clamp(m.hp/m.mhp,0,1),4);plate(m.def.n+' Lv'+m.def.lv,m.x,m.y-.9*sz-6,m.def.lv>me.bl+5?'#ff8a8a':'#ffe9a8')}
  let k=0;for(const s in m.status)if(m.status[s]>G.T){ctx.fillStyle=STATUS_COL[s];ctx.fillRect(m.x-14+k*8,m.y-.9*sz+14,6,6);k++};for(const s in m.status)if(m.status[s]>G.T)drawStatusFx('st_'+s,m.x,s==='freeze'?m.y+m.r*.4:s==='poison'||s==='slow'?m.y+m.r*.3:m.y-.9*sz+2)}});
 for(const p of G.peers.values())if(p.map===G.id&&vis(p.dx,p.dy)){list.push({y:p.dy,f:()=>{const spec=lookSpec({job:p.job,wt:p.wt,hs:p.hs,hc:p.hc,hg:p.hg,sh:p.sh});ctx.globalAlpha=p.hid?.4:1;drawPlayer(p.dx,p.dy,spec,p.mv?'w':'i',p.mv?Math.floor(G.T*9)%4:Math.floor(G.T*2.5)%4,p.dir||'d',!!p.flip,p.n+(p.pt&&p.pt===me.pt?' ♦':''),p.hp,p.mhp,false,{bubble:p.bubble&&p.bubble.until>G.T?p.bubble:null});ctx.globalAlpha=1}})}
 if(me.alive)list.push({y:me.y,f:()=>{
  let anim='i',fr=Math.floor(G.T*2.5)%4;if(me.swing>0){anim='a';fr=Math.min(3,Math.floor((1-me.swing/.22)*4))}else if(me.moving){anim='w';fr=Math.floor(G.T*9)%4}
  if(me.sit){anim='i';fr=0}
  const dir=Math.abs(me.face.y)>Math.abs(me.face.x)?(me.face.y>0?'d':'u'):'s';
  ctx.globalAlpha=me.hidden?.45:1;drawPlayer(me.x,me.y,meSpec(),anim,fr,dir,dir==='s'&&me.face.x<-.1,me.name,me.hp,P.maxhp,true,{bubble:me.bubble});ctx.globalAlpha=1;
  if(me.sit){ctx.font='700 11px Kanit';ctx.fillStyle='#bfe4ff';ctx.textAlign='center';ctx.fillText('z z z',me.x,me.y-62)}
  if(me.cast){const s=SKILLS[me.cast.id],p=clamp((G.T-me.cast.start)/(me.cast.end-me.cast.start),0,1);ctx.fillStyle='rgba(0,0,0,.75)';ctx.fillRect(me.x-24,me.y-30,48,7);ctx.fillStyle='#ffd24a';ctx.fillRect(me.x-23,me.y-29,46*p,5);plate(s.n,me.x,me.y-38,'#fff')}}});
 if(window.sysDrawAllies)sysDrawAllies(list,vis);
 list.sort((a,b)=>a.y-b.y);for(const o of list)o.f();
 for(const f of G.fxs)if(vis(f.x,f.y,160))drawFx(f);
 drawVproj();
 for(const p of G.projs){const sh=FXN.arrow;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.ang);ctx.drawImage(sh.cv,0,0,32,32,-22,-22,44,44);ctx.restore()}
 for(const f of G.floats){ctx.globalAlpha=1-f.t/1.1;ctx.font='800 '+(f.big?19:14)+'px Kanit,system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.85)';const y=f.y-f.t*34;ctx.strokeText(f.txt,f.x,y);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,y);ctx.globalAlpha=1}
 ctx.restore();
 if(me.dmgT>0){ctx.fillStyle='rgba(255,0,0,.16)';ctx.fillRect(0,0,vw,vh)}
 uiRenderMini()}
G.imgCache={};

/* ---------- Input ---------- */
addEventListener('keydown',e=>{
 if(!G.started)return;const ci=$('ci');
 if(document.activeElement===ci){if(e.key==='Enter'){const v=ci.value;ci.value='';ci.blur();handleChat(v)}else if(e.key==='Escape')ci.blur();e.stopPropagation();return}
 if(document.activeElement&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){return}
 const k=e.key.toLowerCase();G.keys[k]=true;
 if(k==='enter'||k==='/'){ci.focus();if(k==='/')setTimeout(()=>{ci.value='/'},0);e.preventDefault();return}
 if(k==='escape'){uiCloseAll();return}
 if(/^[1-9]$/.test(k))useHot(+k-1);
 else if(k==='x'){if(me.alive&&!G.def.safe||me.alive){me.sit=!me.sit;if(me.sit){me.dest=null;me.target=null}}}
 else if(k==='z'){for(const dr of G.drops)if(Math.hypot(dr.x-me.x,dr.y-me.y)<90)pickup(dr)}
 else if(k===' '){e.preventDefault();const m=nearestMob(420);if(m){me.target=m;me.dest=null}}
 else if(k==='tab'){e.preventDefault();cycleTarget()}
 else uiHotkey(k);
 if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault()});
addEventListener('keyup',e=>{G.keys[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{G.keys={}});
function cycleTarget(){const l=G.mobs.filter(m=>m.alive&&dist(m,me)<460).sort((a,b)=>dist(a,me)-dist(b,me));if(!l.length)return;const i=l.indexOf(me.target);me.target=l[(i+1)%l.length]}
function useHot(i){const h=me.hot[i];if(!h)return;if(h.t==='skill')useSkill(h.id);else if(h.t==='item')useItemId(h.id)}
function useItemId(id){const idx=me.inv.findIndex(i=>i.id===id);if(idx<0){toast('ไม่มี '+ITEMS[id].n);return}useItem(idx)}
function useItem(idx){const it=me.inv[idx];if(!it||!me.alive)return;const d=D(it);
 if(d.type!=='use'){if(d.slot)equipItem(idx);return}
 if(d.hp){if(me.hp>=P.maxhp&&!d.sp&&!d.cure)return;me.hp=Math.min(P.maxhp,me.hp+Math.floor(d.hp*(1+P.S.vit/100)));flt(me.x,me.y-34,'+'+d.hp,'#6dffa8')}
 if(d.sp){me.sp=Math.min(P.maxsp,me.sp+d.sp);flt(me.x,me.y-34,'+'+d.sp,'#7fb8ff')}
 if(d.cure)for(const k of d.cure)delete me.status[k];
 if(d.warp==='save'){const s=me.save;loadMap(s.map,s.x,s.y);netPresenceNow()}
 removeItem(idx,1);beep(520,.08);uiDirty()}
addEventListener('pointermove',e=>{G.mx=e.clientX;G.my=e.clientY});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{
 if(!G.started||!me.alive)return;G.mx=e.clientX;G.my=e.clientY;uiCloseMenus();
 const wx=e.clientX+G.cam.x,wy=e.clientY+G.cam.y;me.sit=false;
 for(const n of NPCS)if(n.map===G.id&&Math.hypot(n.x*TS+16-wx,n.y*TS+16-wy)<30){me.npcGoal=n;me.dest={x:n.x*TS+16,y:n.y*TS+16+34};me.target=null;return}
 for(const dr of G.drops)if(Math.hypot(dr.x-wx,dr.y-wy)<20){me.dropGoal=dr;me.dest={x:dr.x,y:dr.y};me.target=null;return}
 let best=null,bd=1e9;for(const m of G.mobs){if(!m.alive)continue;const dd=Math.hypot(m.x-wx,(m.y-m.r*.2)-wy);if(dd<m.r+14&&dd<bd){best=m;bd=dd}}
 if(best){me.target=best;me.dest=null;me.npcGoal=null;return}
 me.target=null;me.npcGoal=null;me.dropGoal=null;me.dest={x:clamp(wx,40,G.W*TS-40),y:clamp(wy,40,G.H*TS-40)};G.fxs.push({s:'ring',x:me.dest.x,y:me.dest.y,sz:34,t:0,life:.4,rot:0})});

/* ---------- Save ---------- */
const SAVE_KEY='aethoria_rune_v1';
function saveGame(){try{const o=Object.assign({},me);for(const k of['target','dest','cast','npcGoal','dropGoal','bubble','P','status','_pt','_noAmmo'])delete o[k];o.sit=false;o.hidden=false;o.buffs={};o.map=G.id;localStorage.setItem(SAVE_KEY,JSON.stringify(o))}catch(e){}}
function loadSave(){try{const j=localStorage.getItem(SAVE_KEY);return j?JSON.parse(j):null}catch(e){return null}}

/* ---------- Network ---------- */
function netChat(o){if(G.room)G.room.emit('chat',Object.assign({uid:G.UID,n:me.name},o))}
function netPresenceNow(){G.presT=0;netPresence()}
function netPresence(){G.presT=.14;if(!G.room||!me)return;const e=me.eq,p={uid:G.UID,n:me.name,job:me.job,hs:me.look.hs,hc:me.look.hc,hg:e.head?D(e.head).hg||null:null,wt:weaponType(),sh:e.shield?1:0,map:G.id,x:Math.round(me.x),y:Math.round(me.y),hp:Math.round(me.hp),mhp:P.maxhp,bl:me.bl,pt:me.pt,hid:me.hidden?1:0},j=JSON.stringify(p);if(j!==G.lastPres||(G.T|0)%3===0){G.lastPres=j;try{G.room.presence(p)}catch(x){}}}
function unwrap(d){return(d&&d.data&&typeof d.data==='object'&&d.n===undefined&&d.k===undefined&&d.s===undefined)?d.data:d}
function handlePeers(list){try{const arr=Array.isArray(list)?list:Object.values(list||{}),seen=new Set();
 for(const e of arr){const s=e&&(e.state||e.presence||e.data||e.value)||e;if(!s||!s.uid||s.uid===G.UID||typeof s.x!=='number')continue;seen.add(s.uid);let p=G.peers.get(s.uid);
  if(!p){p={uid:s.uid,dx:s.x,dy:s.y};G.peers.set(s.uid,p);uiChat('➕ '+String(s.n).slice(0,14)+' เข้าสู่โลก','#8dffc0')}
  p.n=String(s.n||'?').slice(0,14);p.job=JOBS[s.job]?s.job:'initiate';p.hs=s.hs|0;p.hc=/^#[0-9a-f]{6}$/i.test(s.hc)?s.hc:'#5a3a1e';p.hg=['straw','cap','wiz','crown'].includes(s.hg)?s.hg:null;p.wt=WPN_ASPD[s.wt]?s.wt:'fist';p.sh=!!s.sh;p.map=String(s.map);p.x=+s.x;p.y=+s.y;p.hp=+s.hp;p.mhp=+s.mhp||1;p.bl=s.bl|0;p.pt=String(s.pt||'').slice(0,16);p.hid=!!s.hid}
 for(const[k,p]of G.peers)if(!seen.has(k)){G.peers.delete(k);uiChat('➖ '+p.n+' ออกจากโลก','#99a')}}catch(e){console.error(e)}}
async function connectRoom(){try{if(typeof claude==='undefined'||!claude.use)return;const room=await claude.use('room');if(!room)return;G.room=room;
 room.on('chat',d=>{d=unwrap(d);if(!d||d.uid===G.UID||!d.t)return;const t=String(d.t).slice(0,120),n=String(d.n||'?').slice(0,14);
  if(d.ch==='party'){if(!me.pt||d.pt!==me.pt)return;uiChat('[ปาร์ตี้] '+n+': '+t,'#9fe8b0')}
  else if(d.ch==='whisper'){if(String(d.to||'').toLowerCase()!==me.name.toLowerCase())return;uiChat('[กระซิบ] '+n+': '+t,'#ff9ae0');G.lastWhisper=n}
  else if(d.ch==='sys')uiChat('★ '+t,'#ffd24a');
  else{uiChat(n+': '+t,'#e8ecf4');const p=G.peers.get(d.uid);if(p)p.bubble={t,until:G.T+4}}});
 room.on('fx',d=>{d=unwrap(d);if(!d||d.uid===G.UID||typeof d.x!=='number'||!FXN[d.s]||String(d.map)!==G.id)return;G.fxs.push({s:d.s,x:d.x,y:d.y,sz:Math.min(260,+d.sz||100),rot:+d.rot||0,t:0,life:Math.min(1.5,+d.life||.6)})});
 room.on('party',d=>{d=unwrap(d);if(!d||d.uid===G.UID||!Array.isArray(d.to)||!d.to.includes(G.UID)||!me.pt)return;const p=G.peers.get(d.uid);if(!p||p.pt!==me.pt)return;
  if(d.k==='exp'){const b=clamp(+d.b||0,0,1e7),j=clamp(+d.j||0,0,1e7);gainExp(b,j);flt(me.x,me.y-50,'+'+b+' EXP (ปาร์ตี้)','#8be9ff')}
  else if(d.k==='heal'){const a=clamp(+d.amt||0,0,5000);me.hp=Math.min(P.maxhp,me.hp+a);flt(me.x,me.y-34,'+'+a,'#6dffa8');sprFx('heal',me.x,me.y,90,.8,0,true)}
  else if(d.k==='buff'&&BUFFS[d.buff]&&d.buff!=='hide'){applyBuff(d.buff,clamp(d.lv|0,1,10),clamp(+d.dur||30000,1000,300000),d.buff==='kyrie'?{shield:150+(d.lv|0)*120}:null);sprFx('buff',me.x,me.y,100,.8,0,true)}});
 room.on('ann',d=>{d=unwrap(d);if(!d||!d.t)return;uiAnnounce(String(d.n||'GM').slice(0,14),String(d.t).slice(0,140))});
 room.onPeers(handlePeers);uiChat('🌐 เชื่อมต่อโลกออนไลน์แล้ว — ผู้เล่นที่เปิดหน้านี้พร้อมกันจะเห็นกันและเล่นปาร์ตี้ได้','#8dffc0');netPresenceNow()}catch(e){G.room=null;console.warn('room unavailable',e)}}
