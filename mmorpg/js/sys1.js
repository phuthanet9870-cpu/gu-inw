'use strict';
/* ===== Systems pack 1: new items, companions (pet / homunculus / mercenary), crafting & cooking, bonuses ===== */
const SYS={act:{},npc:{},ready:null};
const SB=(a,t,c)=>'<button class="b '+(c||'')+'" data-a="'+a+'">'+t+'</button>';
const SROW=(ic,main,sub,btns)=>'<div class="row">'+(ic?icon(ic):'')+'<div class="grow"><b>'+main+'</b>'+(sub?'<div class="mute small">'+sub+'</div>':'')+'</div>'+(btns||'')+'</div>';
const SHEX=(h,s,l)=>{h/=360;const f=n=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l),c=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(c*255).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};

/* ---------- items ---------- */
I('lure','Taming Lure','use',{w:1,price:350,ic:['feather','#ff9ad0'],tame:1,d:'เลือกมอนสเตอร์ธรรมดาแล้วใช้ เพื่อเชื่องเป็นสัตว์เลี้ยง (HP ต่ำ = โอกาสสูง)'});
I('pet_food','Critter Biscuit','use',{w:1,price:40,ic:['herb','#d9a45a'],petfood:1,d:'อาหารสัตว์เลี้ยง (ใช้ที่หน้าต่างสหาย)'});
I('hom_food','Alchemist Pellet','use',{w:1,price:60,ic:['herb','#8fe0c0'],homfood:1,d:'อาหารโฮมุนคูลัส'});
I('vessel','Soul Vessel','use',{w:2,price:2500,ic:['gem','#7fe8ff'],vessel:1,d:'ภาชนะวิญญาณ ใช้สร้างโฮมุนคูลัส (สุ่มชนิด)'});
I('pet_egg','Pet Egg','egg',{w:2,price:100,ic:['gem','#f4e6c8'],d:'ไข่สัตว์เลี้ยง ใช้เพื่อฟักออกมา'});
I('star_crumb','Star Crumb','etc',{w:1,price:3000,ic:['star','#ffe27a'],d:'ใช้ตอนตีอาวุธ รับประกัน ★ เพิ่ม ATK'});
I('echo_shard','Echo Shard','etc',{w:1,price:400,ic:['gem','#9a8aff'],d:'เศษพลังจากห้องทดสอบเอคโค่'});
I('citadel_seal','Citadel Seal','etc',{w:1,price:1500,ic:['star','#ff9a4a'],d:'ตราจากป้อมออบซิเดียน'});
I('elixir','Phoenix Elixir','use',{w:6,price:900,hp:900,ic:['pot','#ffb03a'],d:'ฟื้น HP 900'});
I('mana_elixir','Moonwell Elixir','use',{w:6,price:1400,sp:300,ic:['pot','#6a8cff'],d:'ฟื้น SP 300'});
W('cr_dirk','Whisper Dirk','dagger',52,{slots:2,price:4400,w:12,req:18,wlv:2,ic:['dagger','#9affc4'],bonus:{crit:5}});
W('cr_blade','Forgemaster Blade','sword',72,{slots:2,price:5000,w:55,req:20,wlv:2,ic:['sword','#9fe8ff']});
W('cr_axe','Hearthsplitter','axe',85,{slots:2,price:5200,w:90,req:22,wlv:2,ic:['axe','#d8b070']});
W('cr_bow','Gale Longbow','bow',58,{slots:2,price:5000,w:40,req:20,wlv:2,ic:['bow','#a0e870']});
W('cr_staff','Runewood Staff','staff',30,{slots:2,price:5000,w:40,req:20,wlv:2,matk:70,ic:['staff','#c98fff']});
W('cr_mace','Sunforged Mace','mace',66,{slots:2,price:5000,w:60,req:20,wlv:2,ic:['mace','#ffe27a'],bonus:{maxhp:100}});
W('cr_great','Dawnbreaker','sword',130,{slots:1,price:20000,w:90,req:35,wlv:3,ic:['sword','#ff9a4a'],ele:'holy'});
A('cr_helm','Ironclad Helm','head',9,{slots:1,price:2500,req:15,ic:['hat','#9aa5b1']});
A('cr_mail','Bastion Mail','armor',28,{slots:1,price:6000,req:22,ic:['armor','#8aa0c0'],w:140});
A('cr_shield','Bulwark Shield','shield',12,{slots:1,price:4000,req:20,ic:['shield','#c9a24a'],w:60});
A('cr_boots','Trailwalker Boots','shoes',6,{slots:1,price:3000,req:18,ic:['boots','#a07040'],bonus:{agi:2}});
A('cr_cloak','Shadeweave Cloak','garment',8,{slots:1,price:3500,req:18,ic:['cape','#6a4a9a'],bonus:{flee:8}});
const FOODS={
 f_str:['Fang Steak','sword',{str:5},'#e0a060',{wolf_fang:2,herb_red:2}],
 f_agi:['Honey Wasp Tart','wind',{agi:5},'#f2c94c',{stinger:3,sprout_leaf:3}],
 f_vit:['Moss Stew','shield',{vit:5},'#6fa84a',{moss_clump:3,gloop_jelly:3}],
 f_int:['Spore Soup','flame',{int:5},'#c98fe0',{spore:3,herb_red:1}],
 f_dex:['Bat Skewer','eye',{dex:5},'#9a7aff',{bat_wing:3,herb_red:2}],
 f_luk:['Pelt-Wrapped Roll','star',{luk:5},'#ffe27a',{rabbit_pelt:3,sprout_leaf:2}],
 f_hp:['Ember Stew','cross',{maxhpp:10},'#ff6a3a',{slug_slime:2,ember_core:1}]};
for(const k in FOODS){const f=FOODS[k];BUFFS[k]={n:f[0],ic:f[1],mod:()=>f[2]};I('food_'+k,f[0],'use',{w:2,price:250,ic:['pot',f[3]],food:k,d:'บัฟ 20 นาที ('+Object.entries(f[2]).map(([a,b])=>a.toUpperCase()+' +'+b+(a.endsWith('p')?'%':'')).join(', ')+')'})}
BUFFS.sys={n:'System',ic:'star',mod:()=>sysBonus()};

/* ---------- Emperium art (castle crystal) ---------- */
MFN.emperium=(g,f)=>{const p=[0,1,2,1][f];ell(g,'rgba(255,210,90,.35)',16,15,12+p,12+p);poly(g,'#ffd24a',[[16,2],[25,12],[21,28],[11,28],[7,12]]);poly(g,'#fff1a8',[[16,2],[21,12],[16,26],[11,12]]);poly(g,'#c98a1a',[[16,12],[25,12],[21,28],[16,28]]);PX(g,'#fff',14,8,2,4);PX(g,'#5a3a1e',9,28,14,2)};
MSH.emperium={cw:32,cv:mkSheet(4,1,32,32,(g,i)=>MFN.emperium(g,i))};MSZ.emperium=76;
M('emperium','Emperium',45,{hp:42000,def:55,mdef:40,atk:[1,2],exp:60,jexp:0,ele:'holy',race:'formless',size:1,spd:0,mode:'p',rng:1,boss:true,spr:'emperium',rsp:120,drops:[]});
MAPS.inst={n:'Echo Trial',th:'ห้องทดสอบเอคโค่',w:40,h:40,theme:'cave',seed:777,start:[20,33],safe:false,warps:[{x:20,y:37,to:'town',tx:24,ty:26}],spawns:[]};
MAPS.castle={n:'Obsidian Citadel',th:'ป้อมออบซิเดียน',w:52,h:52,theme:'waste',seed:909,start:[26,47],safe:false,warps:[{x:26,y:49,to:'town',tx:24,ty:26}],spawns:[['ashwraith',9],['cinderimp',8],['magmaslug',6],['emperium',1]]};
NPCS.push(
 {id:'beast',n:'Beastmaster Kio',th:'ผู้เชื่องสัตว์ ไคโอ',x:19,y:20,map:'town',look:{c:'#4f8f3a',h:'#6b4a2a',k:'artisan'}},
 {id:'alch',n:'Alchemist Nyx',th:'นักเล่นแร่ ไนซ์',x:29,y:20,map:'town',look:{c:'#2f8f9f',h:'#e8e8f0',k:'robe'}},
 {id:'craft',n:'Artisan Hale',th:'ช่างฝีมือ เฮล',x:19,y:32,map:'town',look:{c:'#8a4a2a',h:'#333',k:'artisan'}},
 {id:'guild',n:'Guildmaster Sera',th:'กิลด์มาสเตอร์ เซร่า',x:29,y:32,map:'town',look:{c:'#9a2f4a',h:'#ffd24a',k:'armor'}},
 {id:'inst',n:'Warden Orrin',th:'ผู้พิทักษ์ออร์ริน',x:24,y:16,map:'town',look:{c:'#3a3a6a',h:'#bfe4ff',k:'robe'}},
 {id:'merc',n:'Broker Dag',th:'นายหน้าทหารรับจ้าง ดาก',x:14,y:24,map:'town',look:{c:'#6a6a6a',h:'#a04a2a',k:'armor'}},
 {id:'board',n:'Bounty Board',th:'กระดานประกาศล่า',x:34,y:24,map:'town',look:{c:'#5a3a1e',h:'#d8b070',k:'cleric'}});

/* ---------- bonuses from all systems (applied through a hidden permanent buff) ---------- */
const PETB={beast:{atkp:4,crit:3},plant:{maxhpp:5,def:2},insect:{flee:8,hit:8},undead:{matkp:4,mdef:4},formless:{maxspp:6,castr:3},demon:{atkp:2,matkp:2},fish:{maxhp:120,flee:4},brute:{atkp:5}};
const GSK={bless:['Guild Might','atk',l=>({atk:3*l})],vit:['Guild Vitality','hp',l=>({maxhpp:l})],fleet:['Guild Swiftness','spd',l=>({spd:l})],tough:['Guild Bulwark','def',l=>({def:2*l})],wisdom:['Guild Wisdom','sp',l=>({maxspp:l,castr:l})]};
function petTier(p){const i=p.int;return i<100?'ต่อต้าน':i<250?'ขี้อาย':i<750?'เป็นกลาง':i<910?'สนิทสนม':'ซื่อสัตย์'}
function addB(o,b){for(const k in b)o[k]=(o[k]||0)+b[k]}
function sysBonus(){const o={};
 if(me.pet&&me.pet.out&&me.pet.int>=750){const r=MOBS[me.pet.mob].race,b=PETB[r]||PETB.brute,m=me.pet.int>=910?1.5:1;for(const k in b)o[k]=(o[k]||0)+Math.round(b[k]*m*10)/10}
 const h=me.hom;if(h&&h.out){if(h.t==='amistr')addB(o,{maxhpp:3+h.lv*.3});if(h.t==='filir')addB(o,{aspd:1+Math.floor(h.lv/8)});if(h.t==='lif')addB(o,{maxspp:3+h.lv*.3});if(h.t==='vani')addB(o,{atkp:2+h.lv*.2})}
 if(me.guild){addB(o,{maxhp:me.guild.lv*20});for(const k in GSK){const l=me.guild.sk&&me.guild.sk[k]||0;if(l)addB(o,GSK[k][2](l))}if(G.castle&&G.castle.gd===me.guild.name)addB(o,{atkp:3,maxhpp:5})}
 const a=(me.ach||[]).length;if(a)addB(o,{atk:a,maxhp:a*15});
 const r=me.reb|0;if(r)addB(o,{maxhpp:12*r,maxspp:8*r,str:2*r,agi:2*r,vit:2*r,int:2*r,dex:2*r,luk:2*r});
 const w=me.eq&&me.eq.weapon;if(w&&w.star)addB(o,{atk:w.star*8});
 return o}

/* ---------- Companions ---------- */
const HOMT={
 lif:{n:'Lif',th:'ลิฟ',col:'#7fe0a0',m:.7,cd:1.6,d:'ฮีลเจ้าของเมื่อ HP < 70% · +SP สูงสุด'},
 amistr:{n:'Amistr',th:'อะมิสตร์',col:'#d9a45a',m:1.1,cd:1.5,d:'ทนทาน +HP สูงสุด · ตีแรง'},
 filir:{n:'Filir',th:'ฟิลีร์',col:'#ff9a9a',m:.8,cd:.75,d:'โจมตีเร็ว · +ASPD'},
 vani:{n:'Vanilmirth',th:'วานิลเมิร์ธ',col:'#c98fff',m:1,cd:1.3,d:'ความเสียหายสุ่ม 0.2–2.4 เท่า · +ATK%'}};
const MERCT={sword:{th:'นักดาบรับจ้าง',cost:250,rng:36,cd:1.1,m:1,col:'#c9a24a',d:'สมดุล'},archer:{th:'นักธนูรับจ้าง',cost:300,rng:260,cd:1.3,m:.85,col:'#6fcf7a',d:'โจมตีระยะไกล'},lancer:{th:'นักหอกรับจ้าง',cost:350,rng:58,cd:1.5,m:1.35,col:'#7fb8ff',d:'ช้าแต่หนัก'}};
G.rt={};
(function(){const _sh={};SYS.homSheet=t=>_sh[t]||(_sh[t]=mkSheet(4,1,32,32,(g,f)=>{const c=HOMT[t].col,b=[0,-2,0,-1][f],d=shade(c,-.35),l=shade(c,.45);
  ell(g,'rgba(0,0,0,.0)',16,28,1,1);
  if(t==='lif'){poly(g,l,[[7,13+b],[2,8+b+f%2*2],[9,16+b]]);poly(g,l,[[25,13+b],[30,8+b+(f+1)%2*2],[23,16+b]])}
  if(t==='amistr'){poly(g,d,[[10,8+b],[8,2+b],[13,7+b]]);poly(g,d,[[22,8+b],[24,2+b],[19,7+b]])}
  if(t==='filir'){poly(g,d,[[16,3+b],[12,10+b],[20,10+b]]);PX(g,l,15,5+b,2,3)}
  if(t==='vani'){ell(g,l,16,5+b,2,2);PX(g,d,15,6+b,2,4)}
  ell(g,d,16,19+b,9,8);ell(g,c,16,18+b,8,7);ell(g,l,13,15+b,3,2);PX(g,'#fff',12,17+b,3,3);PX(g,'#fff',18,17+b,3,3);PX(g,'#202030',13,18+b,2,2);PX(g,'#202030',19,18+b,2,2);PX(g,d,15,22+b,3,1);
  PX(g,d,11,26,3,2+(f&1));PX(g,d,19,26,3,2+((f+1)&1))}));})();
function rtOf(k){const r=G.rt[k]||(G.rt[k]={x:me.x+rnd(-30,30),y:me.y+rnd(10,30),cd:1,fl:1,mv:0});return r}
function allyAI(a,dt,o){
 a.cd-=dt;let gx=me.x+o.off[0],gy=me.y+o.off[1],sp=o.spd,t=null;
 if(o.fight&&!G.def.safe){t=me.target&&me.target.alive&&dist(me.target,me)<520?me.target:null;
  if(!t){let b=1e9;for(const m of G.mobs)if(m.alive&&m.state==='chase'){const d=dist(m,me);if(d<340&&d<b){b=d;t=m}}}}
 if(t){const d=dist(t,a);a.fl=t.x<a.x?-1:1;if(d>o.rng+t.r*.5){gx=t.x;gy=t.y;sp*=1.2}else{gx=a.x;gy=a.y;if(a.cd<=0){a.cd=o.cd;o.hit(t,a)}}}
 const dx=gx-a.x,dy=gy-a.y,d=Math.hypot(dx,dy);a.mv=0;
 if(dist(a,me)>650){a.x=me.x+o.off[0];a.y=me.y+o.off[1]}
 else if(d>10){const st=Math.min(d,sp*(d>220?2.2:1)*dt);a.mv=mv(a,dx/d*st,dy/d*st,8);if(!t&&Math.abs(dx)>3)a.fl=dx<0?-1:1}}
function petDmg(){const p=me.pet,d=MOBS[p.mob],av=(d.atk[0]+d.atk[1])/2;return Math.max(1,Math.round((av*(.15+.3*p.int/1000)+p.lv*2)*(1+p.lv*.04)))}
function homDmg(){const h=me.hom,m=HOMT[h.t].m;let x=(10+h.lv*3.2+me.bl*.8)*m;if(h.t==='vani')x*=rnd(.2,2.4);return Math.max(1,Math.round(x*rnd(.9,1.1)))}
function mercDmg(){const t=MERCT[me.merc.t];return Math.max(1,Math.round((14+me.bl*3.4)*t.m*rnd(.85,1.15)))}
function sysCompanions(dt){
 const p=me.pet;
 if(p){p.tk=(p.tk||0)+dt;if(p.tk>=20){p.tk=0;p.hun=Math.max(0,p.hun-1);if(p.hun<=15)p.int=Math.max(0,p.int-2);if(p.hun===0&&p.int===0){uiChat('😢 '+p.name+' หนีไปเพราะหิวและไม่สนิทกับคุณ','#ff9a9a');me.pet=null;calc();uiDirty();return}}
  if(p.out){const a=rtOf('pet');allyAI(a,dt,{off:[-30,18],spd:130,fight:p.int>=250&&p.hun>0,rng:34,cd:1.7,hit:(t)=>{sprFx('hit',t.x,t.y,36,.25,0,true);dealToMob(t,{dmg:petDmg(),ele:'neutral'})}})}}
 const h=me.hom;
 if(h){h.tk=(h.tk||0)+dt;if(h.tk>=20){h.tk=0;h.hun=Math.max(0,h.hun-1)}
  if(h.out){const a=rtOf('hom'),T=HOMT[h.t];a.hc=(a.hc||0)-dt;
   if(h.t==='lif'&&a.hc<=0&&me.hp<P.maxhp*.7&&h.hun>0&&me.alive){a.hc=6;const amt=40+h.lv*8+Math.floor(P.int/2);me.hp=Math.min(P.maxhp,me.hp+amt);flt(me.x,me.y-34,'+'+amt,'#6dffa8');sprFx('heal',me.x,me.y,80,.7,0,true)}
   allyAI(a,dt,{off:[30,20],spd:150,fight:h.hun>0,rng:36,cd:T.cd,hit:(t)=>{sprFx('hit',t.x,t.y,36,.25,0,true);dealToMob(t,{dmg:homDmg(),ele:'neutral'})}})}}
 const m=me.merc;
 if(m){m.left-=dt;if(m.left<=0){uiChat('📜 สัญญาของ '+MERCT[m.t].th+' หมดลง','#b8a8d8');me.merc=null;uiDirty()}
  else{const a=rtOf('merc'),T=MERCT[m.t];allyAI(a,dt,{off:[0,34],spd:165,fight:true,rng:T.rng,cd:T.cd,hit:(t,a)=>{if(T.rng>100)sprFx('arrow_hit',t.x,t.y,44,.3,0,true);else sprFx('hit',t.x,t.y,40,.25,0,true);dealToMob(t,{dmg:mercDmg(),ele:'neutral'})}})}}}
function sysDrawAllies(list,vis){
 const mk=(k,fn)=>{const a=G.rt[k];if(a&&vis(a.x,a.y))list.push({y:a.y,f:()=>fn(a)})};
 if(me.pet&&me.pet.out)mk('pet',a=>{const sh=MSH[me.pet.mob],sz=MSZ[me.pet.mob]*.62,fr=a.mv?Math.floor(G.T*7)%4:Math.floor(G.T*2)%4;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(a.x,a.y+6,sz*.3,sz*.12,0,0,7);ctx.fill();ctx.save();ctx.translate(a.x,a.y+4-.88*sz);ctx.scale(a.fl,1);ctx.drawImage(sh.cv,fr*sh.cw,0,sh.cw,sh.cw,-sz/2,0,sz,sz);ctx.restore();plate(me.pet.name,a.x,a.y-sz*.8,'#ffd7a8')});
 if(me.hom&&me.hom.out)mk('hom',a=>{const sh=SYS.homSheet(me.hom.t),fr=a.mv?Math.floor(G.T*8)%4:Math.floor(G.T*2.5)%4,sz=60;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(a.x,a.y+6,12,4,0,0,7);ctx.fill();ctx.save();ctx.translate(a.x,a.y+8-sz);ctx.scale(a.fl,1);ctx.drawImage(sh,fr*164,0,164,164,-sz/2,0,sz,sz);ctx.restore();plate(HOMT[me.hom.t].th+' Lv'+me.hom.lv,a.x,a.y-sz+4,'#9fffd0')});
 if(me.merc)mk('merc',a=>{const T=MERCT[me.merc.t],sh=npcSheet({id:'merc_'+me.merc.t,th:T.th,look:{k:'armor',c:T.col,h:'#444'}}),fr=Math.floor(G.T*2.2)%4;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(a.x,a.y+12,12,5,0,0,7);ctx.fill();ctx.save();ctx.translate(a.x,0);ctx.scale(a.fl,1);ctx.drawImage(sh,fr*164,0,164,164,-42,a.y-64,84,84);ctx.restore();plate(T.th,a.x,a.y-58,'#ffd24a')})}
function companionExp(b){
 const lvUp=(o,k,max)=>{o.xp+=Math.floor(b*.12);let n=o.lv*70;while(o.xp>=n&&o.lv<max){o.xp-=n;o.lv++;n=o.lv*70;uiChat('⭐ '+k+' เลเวลอัป! Lv '+o.lv,'#ffe27a');sprFx('levelup',me.x,me.y-10,80,.7,0,true)}}
 if(me.pet&&me.pet.out&&me.pet.hun>0)lvUp(me.pet,me.pet.name,30);
 if(me.hom&&me.hom.out&&me.hom.hun>0)lvUp(me.hom,HOMT[me.hom.t].th,60)}

/* taming / hatching / items */
function tameTry(idx){const m=me.target;
 if(G.def.safe||!m||!m.alive||dist(m,me)>200){toast('เลือกมอนสเตอร์ในระยะใกล้ก่อน');return}
 if(m.def.boss||m.inst){toast('เชื่องมอนสเตอร์บอสไม่ได้');return}
 removeItem(idx,1);const ch=clamp(78-m.hp/m.mhp*68+P.S.luk*.3-m.def.lv*.7,6,88);
 if(Math.random()*100<ch){m.alive=false;m.respawn=G.T+12;me.target=null;addItem('pet_egg',1,{pet:m.id});me.tamed=(me.tamed|0)+1;sprFx('heal',m.x,m.y,90,.8,0,true);uiChat('🥚 เชื่อง '+m.def.n+' สำเร็จ! ได้ไข่สัตว์เลี้ยง ('+Math.round(ch)+'%)','#ffe27a');beep(820,.15)}
 else{uiChat('เชื่อง '+m.def.n+' ไม่สำเร็จ ('+Math.round(ch)+'%)','#ff9a9a');m.agro=true;m.state='chase'}uiDirty()}
function hatchEgg(idx){const it=me.inv[idx];if(!it||!it.pet||!MOBS[it.pet])return;if(me.pet){toast('มีสัตว์เลี้ยงอยู่แล้ว (เก็บกลับเป็นไข่ก่อน)');return}
 me.pet=Object.assign({mob:it.pet,name:MOBS[it.pet].n,int:250,hun:60,lv:1,xp:0,out:true},it.ps||{});removeItem(idx,1);sprFx('levelup',me.x,me.y-10,90,.7,0,true);uiChat('🐾 ฟัก '+me.pet.name+' ออกมาแล้ว','#ffe27a');calc();uiDirty()}
function summonHom(){if(countItem('vessel')<1){return false}takeItem('vessel',1);const ks=Object.keys(HOMT),t=ks[ri(0,ks.length-1)];me.hom={t,lv:1,xp:0,hun:70,out:true};sprFx('levelup',me.x,me.y-10,100,.8,0,true);uiChat('⚗ สร้างโฮมุนคูลัส '+HOMT[t].th+' สำเร็จ!','#9fffd0');beep(700,.2);calc();return true}
const _useItem=useItem;
useItem=function(idx){const it=me.inv[idx];if(it){const d=D(it);
  if(d.tame)return tameTry(idx);
  if(d.type==='egg')return hatchEgg(idx);
  if(d.vessel){if(me.hom){toast('มีโฮมุนคูลัสอยู่แล้ว');return}summonHom();uiDirty();return}
  if(d.petfood){if(!me.pet){toast('ยังไม่มีสัตว์เลี้ยง');return}feedPet(idx);return}
  if(d.homfood){if(!me.hom){toast('ยังไม่มีโฮมุนคูลัส');return}me.hom.hun=Math.min(100,me.hom.hun+35);removeItem(idx,1);toast('ให้อาหาร '+HOMT[me.hom.t].th);uiDirty();return}
  if(d.food){applyBuff(d.food,1,1200000);removeItem(idx,1);beep(600,.1);toast('ได้รับบัฟ '+BUFFS[d.food].n+' 20 นาที');uiDirty();return}}
 return _useItem(idx)};
function feedPet(idx){const p=me.pet;if(p.hun>85){p.int=Math.max(0,p.int-15);toast(p.name+' อิ่มเกินไป! สนิทลดลง')}else{p.hun=Math.min(100,p.hun+30);p.int=Math.min(1000,p.int+10);toast('ให้อาหาร '+p.name+' (สนิท +10)')}removeItem(idx,1);calc();uiDirty()}
const _itemName=itemName;itemName=function(it){const n=_itemName(it);return(it.star?'★'.repeat(it.star)+' ':'')+n+(it.pet?' ('+MOBS[it.pet].n+')':'')};

/* ---------- Crafting / brewing / cooking ---------- */
const RECIPES={
 forge:[['cr_dirk',{ore_w:2,wolf_fang:5,bat_wing:3},1500],['cr_blade',{ore_w2:2,old_bone:8,ghoul_claw:3},3000],['cr_axe',{ore_w2:2,moss_clump:10,rabbit_pelt:8},3000],['cr_bow',{ore_w2:1,sprout_leaf:15,stinger:10},2500],['cr_staff',{ore_w2:1,spore:12,wraith_ash:3},3500],['cr_mace',{ore_w2:2,ghoul_claw:5,ember_core:2},3500],['cr_great',{ore_w2:5,ember_core:8,scorp_tail:6,crown_shard:1},15000],
  ['cr_helm',{ore_a:2,rabbit_pelt:6,bat_wing:2},1200],['cr_mail',{ore_a:4,ghoul_claw:4,slug_slime:5},4000],['cr_shield',{ore_a:3,old_bone:6,moss_clump:4},2500],['cr_boots',{ore_a:1,rabbit_pelt:10,stinger:6},1500],['cr_cloak',{ore_a:1,bat_wing:8,wraith_ash:2},2000]],
 brew:[['tonic',{herb_red:4,gloop_jelly:2},100,3],['draught',{tonic:3,spore:2},300,2],['sp_tonic',{gloop_jelly:6,sprout_leaf:3},150,2],['sp_draught',{sp_tonic:3,wraith_ash:1},400,2],['antidote',{sprout_leaf:3},50,3],['panacea',{antidote:3,spore:4},300,1],['elixir',{draught:3,ember_core:1},500,1],['mana_elixir',{sp_draught:3,wraith_ash:2},700,1]],
 cook:Object.keys(FOODS).map(k=>['food_'+k,FOODS[k][4],120,2])};
function craftChance(kind){const jb=['artisan','forgemaster'].includes(me.job)?18:0;const base=kind==='forge'?50:kind==='brew'?68:78;return clamp(base+P.S.dex*.35+P.S.luk*.25+me.jl*.25+jb,15,96)}
function craftDo(kind,i,crumb){const r=RECIPES[kind][i];if(!r)return'';const[out,mats,fee,qty]=r;
 for(const k in mats)if(countItem(k)<mats[k])return'วัตถุดิบไม่พอ';
 if(me.zeny<fee)return'Crowns ไม่พอ';if(crumb&&countItem('star_crumb')<1)return'ไม่มี Star Crumb';
 for(const k in mats)takeItem(k,mats[k]);me.zeny-=fee;if(crumb)takeItem('star_crumb',1);
 if(Math.random()*100>craftChance(kind)){beep(120,.25);return'💥 ล้มเหลว! วัตถุดิบสูญหาย'}
 const d=ITEMS[out],isEq=!!d.slot;let extra=null,star=0;
 if(d.type==='weapon'){star=(crumb?1:0)+(Math.random()<.06?1:0);if(star)extra={star}}
 if(!addItem(out,qty||1,extra)){me.zeny+=fee;return'น้ำหนักเกิน'}
 me.crafted=(me.crafted|0)+1;sprFx('levelup',me.x,me.y-20,100,.7,0,true);beep(900,.2);uiDirty();
 return'✅ สำเร็จ! ได้ '+d.n+(qty>1?' ×'+qty:'')+(star?' '+'★'.repeat(star):'')}
