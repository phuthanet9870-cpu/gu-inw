'use strict';
/* ===== Systems pack 2: guild, castle siege, market stalls, instance, achievements, bounty, ascension, windows & NPC dialogs ===== */
const GUILD_FEE=3000,VEND_TAX=.05,INST_FEE=500;
const gLv=e=>Math.min(10,1+Math.floor(Math.sqrt(Math.max(0,e)/3000)));
const gNeed=l=>l>=10?0:Math.pow(l,2)*3000;
const gPts=()=>me.guild?me.guild.lv-1-Object.values(me.guild.sk||{}).reduce((a,b)=>a+b,0):0;
const GEMB=['sword','axe','shield','star','flame','gem','cape','ring','arrow','cross','fang','hammer'];
function emblem(name){let h=0;for(const c of name)h=(h*31+c.charCodeAt(0))>>>0;return iconURL([GEMB[h%GEMB.length],SHEX(h%360,.65,.6)])}
const sstr=(s,n)=>String(s==null?'':s).replace(/[<>&"']/g,'').slice(0,n);
const snum=(v,a,b)=>{v=Number(v);return Number.isFinite(v)?clamp(Math.floor(v),a,b):a};
function sysNet(o){if(!G.room)return;try{G.room.emit('x',Object.assign({uid:G.UID,n:me.name},o))}catch(e){}}
function cleanItem(o){if(!o||!ITEMS[o.id])return null;const d=ITEMS[o.id],r={id:o.id,q:snum(o.q,1,999),ref:snum(o.ref,0,20),cards:[]};
 if(Array.isArray(o.cards))for(const c of o.cards.slice(0,4))if(ITEMS[c]&&ITEMS[c].type==='card')r.cards.push(c);
 if(!stackable(d))r.q=1;if(o.star)r.star=snum(o.star,0,5);if(o.pet&&MOBS[o.pet])r.pet=o.pet;return r}
function giveItem(it){const d=ITEMS[it.id];if(stackable(d)){const e=me.inv.find(i=>i.id===it.id);if(e){e.q+=it.q;calc();return}}me.inv.push(it);calc()}

/* ---------- hooks into the core ---------- */
function sysInit(){
 me.ach=me.ach||[];me.vend=me.vend||{on:false,title:'',items:[]};me.reb=me.reb|0;me.crafted=me.crafted|0;
 try{G.castle=JSON.parse(localStorage.getItem('rf_castle')||'null')}catch(e){G.castle=null}
 G.gdir=new Map();G.gmem=new Map();G.vendors=new Map();G.pend={};SYS.gAcc=0;SYS.hb=0;SYS.at=0;SYS.wt=0;SYS.vb=0;
 if(G.def&&SYS.onMap)SYS.onMap(G.id)}
function sysUpdate(dt){
 if(SYS.ready!==me){SYS.ready=me;sysInit()}
 me.buffs.sys={until:1e12,lv:1};sysCompanions(dt);
 SYS.hb-=dt;SYS.at-=dt;SYS.wt-=dt;SYS.vb-=dt;
 if(SYS.hb<=0){SYS.hb=5;if(me.guild){if(SYS.gAcc>0){sysNet({k:'gexp',gd:me.guild.name,a:SYS.gAcc});SYS.gAcc=0}
   sysNet({k:'gh',gd:me.guild.name,ge:me.guild.exp|0,bl:me.bl,job:me.job})}
  for(const[u,v]of G.gmem)if(G.T-v.t>16)G.gmem.delete(u);for(const[u,v]of G.gdir)if(G.T-v.t>16)G.gdir.delete(u)}
 if(SYS.vb<=0){SYS.vb=4;if(me.vend.on&&me.vend.items.length)sysNet({k:'vend',title:sstr(me.vend.title,24),items:me.vend.items.slice(0,12).map(s=>({id:s.id,q:s.q,ref:s.ref,cards:s.cards,star:s.star,pet:s.pet,price:s.price}))});
  for(const[u,v]of G.vendors)if(G.T-v.t>12)G.vendors.delete(u);
  for(const r in G.pend)if(G.T-G.pend[r].t>25){me.zeny+=G.pend[r].amt;delete G.pend[r];uiChat('ผู้ขายไม่ตอบสนอง คืนเงินแล้ว','#ff9a9a')}}
 if(SYS.at<=0){SYS.at=2;achCheck()}
 if(SYS.wt<=0){SYS.wt=2;const ae=document.activeElement;if(!(ae&&ae.tagName==='INPUT'))for(const id of['guild','comp','market','ach','sys'])refreshWin(id,true)}
 if(G.inst&&!G.inst.done&&G.id==='inst'&&G.T>G.inst.t){uiChat('⏰ หมดเวลา! ถูกส่งกลับเมือง','#ff9a9a');loadMap('town',24,26);netPresenceNow()}}
function sysKill(m){
 if(m.inst){m.respawn=Infinity;instKill(m)}
 else if(me.bty&&me.bty.mob===m.id&&me.bty.k<me.bty.n){me.bty.k++;if(me.bty.k>=me.bty.n)toast('✅ ภารกิจล่าค่าหัวสำเร็จ! ไปรับรางวัลที่กระดานประกาศ')}
 if(m.def.mvp)me.mvpk=(me.mvpk|0)+1;
 if(m.id==='emperium')castleBreak()}
const _killMob=killMob;killMob=function(m){_killMob(m);sysKill(m)};
const _gainExp=gainExp;gainExp=function(b,j){if(me.guild&&me.guild.tax&&b>0){const c=Math.floor(b*me.guild.tax/100);if(c>0){b-=c;me.guild.exp+=c;me.guild.lv=gLv(me.guild.exp);SYS.gAcc+=c}}companionExp(b);return _gainExp(b,j)};
const _loadMap=loadMap;loadMap=function(id,tx,ty,silent){_loadMap(id,tx,ty,silent);if(SYS.ready===me)SYS.onMap(id)};
SYS.onMap=function(id){if(id==='inst'&&G.inst&&!G.inst.started)instNext();else if(id!=='inst')G.inst=null;
 for(const k in G.rt){G.rt[k].x=me.x+rnd(-24,24);G.rt[k].y=me.y+rnd(10,30)}};
const _openNpc=openNpc;openNpc=function(n){const f=SYS.npc[n.id];if(f){UI.npc=n;sdlg(f);return}_openNpc(n)};
const _act=act;act=function(a,el){const k=a.split(':')[0];if(SYS.act[k]){try{SYS.act[k](a.split(':'),el)}catch(e){console.error(e)}uiDirty();for(const id of['guild','comp','market','ach','sys'])refreshWin(id,true);return}_act(a,el)};
const _hk=uiHotkey;uiHotkey=function(k){const m={o:'comp',u:'guild',m:'market',h:'ach',y:'sys'};if(m[k])toggleWin(m[k]);else _hk(k)};
const _hc=handleChat;handleChat=function(v){const t=v.trim(),l=t.toLowerCase();
 if(l.startsWith('/g ')){if(!me.guild){uiChat('ยังไม่มีกิลด์','#ff9a9a');return}const s=sstr(t.slice(3),120);uiChat('[กิลด์] '+me.name+': '+s,'#7fd8ff');sysNet({k:'gchat',gd:me.guild.name,t:s});return}
 if(l.startsWith('/gjoin ')){guildJoin(t.slice(7).trim());return}
 if(l==='/guild'){openWin('guild');return}if(l==='/market'||l==='/vend'){openWin('market');return}if(l==='/pet'||l==='/comp'){openWin('comp');return}
 if(l==='/help'){_hc(v);uiChat('ระบบเพิ่มเติม: /g ข้อความ (แชทกิลด์) · /gjoin ชื่อ · /guild · /market · /comp · ปุ่มลัด O สหาย · U กิลด์ · M ตลาด · H ความสำเร็จ · Y เมนูระบบ','#b8a8d8');return}
 _hc(v)};
const _connect=connectRoom;connectRoom=async function(){await _connect();if(G.room)sysNetInit()};
function sdlg(fn,msg){UI.sysDlg=fn;fn(msg)}
const sredo=m=>UI.sysDlg&&UI.sysDlg(m);

/* ---------- network ---------- */
function sysNetInit(){G.room.on('x',d=>{try{d=unwrap(d);if(!d||d.uid===G.UID||typeof d.k!=='string')return;const n=sstr(d.n||'?',14);
 if(d.k==='gh'){const gd=sstr(d.gd,16);if(!gd)return;G.gmem.set(d.uid,{n,gd,bl:snum(d.bl,1,999),job:JOBS[d.job]?d.job:'initiate',t:G.T});const ge=snum(d.ge,0,1e9),o=G.gdir.get(gd);G.gdir.set(gd,{ge:Math.max(ge,o?o.ge:0),t:G.T});
  if(me.guild&&me.guild.name===gd&&ge>me.guild.exp){me.guild.exp=ge;me.guild.lv=gLv(ge)}}
 else if(d.k==='gexp'){if(me.guild&&me.guild.name===sstr(d.gd,16)){me.guild.exp+=snum(d.a,0,1e6);me.guild.lv=gLv(me.guild.exp)}}
 else if(d.k==='gchat'){if(me.guild&&me.guild.name===sstr(d.gd,16))uiChat('[กิลด์] '+n+': '+sstr(d.t,120),'#7fd8ff')}
 else if(d.k==='castle'){G.castle={gd:sstr(d.gd,16),by:n,t:Date.now()};try{localStorage.setItem('rf_castle',JSON.stringify(G.castle))}catch(e){}uiChat('🏰 กิลด์ "'+G.castle.gd+'" ยึดป้อมออบซิเดียนได้โดย '+n+'!','#ffd24a');calc()}
 else if(d.k==='vend'){if(!Array.isArray(d.items))return;const items=[];for(const s of d.items.slice(0,12)){const c=cleanItem(s);if(c){c.price=snum(s.price,1,1e8);items.push(c)}}G.vendors.set(d.uid,{n,title:sstr(d.title,24),items,t:G.T})}
 else if(d.k==='vbuy'){if(d.to!==G.UID)return;vendSell(d,n)}
 else if(d.k==='vok'){if(d.to!==G.UID)return;const p=G.pend[sstr(d.rid,12)];if(!p||p.v!==d.uid)return;const c=cleanItem(d.item);delete G.pend[d.rid];if(!c)return;giveItem(c);uiChat('🛒 ซื้อ '+itemName(c)+(c.q>1?' ×'+c.q:'')+' สำเร็จ','#9fe8b0');beep(800,.1);uiDirty()}
 else if(d.k==='vfail'){if(d.to!==G.UID)return;const p=G.pend[sstr(d.rid,12)];if(!p||p.v!==d.uid)return;me.zeny+=p.amt;delete G.pend[d.rid];uiChat('ซื้อไม่สำเร็จ: '+sstr(d.why,40)+' (คืนเงินแล้ว)','#ff9a9a')}
 }catch(e){console.warn('x msg',e)}})}
function vendSell(d,buyer){const rid=sstr(d.rid,12),fail=w=>sysNet({k:'vfail',to:d.uid,rid,why:w});
 const v=me.vend;if(!v.on)return fail('ร้านปิดแล้ว');const i=snum(d.i,0,99),s=v.items[i];if(!s||s.id!==d.id)return fail('สินค้าเปลี่ยนแล้ว');
 const q=Math.min(snum(d.q,1,999),s.q);if(snum(d.price,0,1e9)!==s.price)return fail('ราคาเปลี่ยนแล้ว');
 const total=s.price*q;me.zeny+=Math.floor(total*(1-VEND_TAX));me.sold=(me.sold|0)+1;
 const out={id:s.id,q,ref:s.ref,cards:s.cards,star:s.star,pet:s.pet};s.q-=q;if(s.q<=0)v.items.splice(i,1);
 sysNet({k:'vok',to:d.uid,rid,item:out});uiChat('💰 '+buyer+' ซื้อ '+itemName(out)+' ×'+q+' ได้ '+Math.floor(total*(1-VEND_TAX))+' cr','#ffe27a');uiDirty()}
function vendBuy(uid,i,q){const v=G.vendors.get(uid);if(!v)return toast('ไม่พบร้านค้า');const s=v.items[i];if(!s)return;q=clamp(q|0,1,s.q);const amt=s.price*q;
 if(me.zeny<amt)return toast('Crowns ไม่พอ');me.zeny-=amt;const rid=Math.random().toString(36).slice(2,10);G.pend[rid]={v:uid,amt,t:G.T};
 sysNet({k:'vbuy',to:uid,rid,i,id:s.id,q,price:s.price});toast('ส่งคำสั่งซื้อแล้ว...')}

/* ---------- guild ---------- */
function guildCreate(name){name=name.trim();if(me.guild)return'มีกิลด์อยู่แล้ว';if(!/^[A-Za-z0-9ก-๙ _-]{2,16}$/.test(name))return'ชื่อ 2–16 ตัวอักษร (ตัวอักษร/ตัวเลข/ช่องว่าง)';
 if(G.gdir.has(name))return'ชื่อนี้มีคนใช้อยู่แล้ว';if(me.zeny<GUILD_FEE)return'ต้องใช้ '+GUILD_FEE+' Crowns';
 me.zeny-=GUILD_FEE;me.guild={name,lv:1,exp:0,sk:{},tax:10,master:true};toast('ก่อตั้งกิลด์ '+name);uiChat('🛡 ก่อตั้งกิลด์ "'+name+'" — ให้เพื่อนพิมพ์ /gjoin '+name+' เพื่อเข้าร่วม','#7fd8ff');sysNet({k:'gh',gd:name,ge:0,bl:me.bl,job:me.job});return''}
function guildJoin(name){name=name.trim();if(me.guild){uiChat('ออกจากกิลด์เดิมก่อน','#ff9a9a');return}const g=G.gdir&&G.gdir.get(name);if(!g){uiChat('ไม่พบกิลด์ "'+name+'" ออนไลน์อยู่ (ต้องมีสมาชิกออนไลน์)','#ff9a9a');return}
 me.guild={name,lv:gLv(g.ge),exp:g.ge,sk:{},tax:10,master:false};uiChat('🛡 เข้าร่วมกิลด์ "'+name+'" แล้ว','#7fd8ff');sysNet({k:'gh',gd:name,ge:g.ge,bl:me.bl,job:me.job});uiDirty()}
function castleBreak(){if(!me.guild){uiChat('ทำลาย Emperium ได้ แต่คุณไม่มีกิลด์จึงยึดป้อมไม่ได้','#ff9a9a');return}
 G.castle={gd:me.guild.name,by:me.name,t:Date.now()};try{localStorage.setItem('rf_castle',JSON.stringify(G.castle))}catch(e){}me.castles=(me.castles|0)+1;
 sysNet({k:'castle',gd:me.guild.name});netChat({ch:'sys',t:'กิลด์ "'+me.guild.name+'" ยึดป้อมออบซิเดียนได้!'});uiChat('🏰 กิลด์ของคุณยึดป้อมได้แล้ว!','#ffd24a');toast('🏰 ยึดป้อมสำเร็จ');calc()}
function rGuild(){const g=me.guild;
 if(!g){let h='<div class="sec mute">ยังไม่มีกิลด์ · ก่อตั้งใช้ '+GUILD_FEE+' Crowns</div><div class="inl"><input id="gnm" placeholder="ชื่อกิลด์" maxlength="16" style="width:160px">'+SB('s_g:create','ก่อตั้ง')+'</div>';
  const l=[...(G.gdir||new Map())];h+='<div class="sec"><b>กิลด์ที่ออนไลน์อยู่</b></div>';
  h+=l.length?l.map(([n,v])=>SROW(emblem(n),esc(n),'Lv '+gLv(v.ge)+' · สมาชิกออนไลน์ '+[...G.gmem.values()].filter(m=>m.gd===n).length,SB('s_g:join:'+encodeURIComponent(n),'เข้าร่วม'))).join(''):'<div class="mute small sec">ยังไม่พบกิลด์ (ต้องมีผู้เล่นอื่นเปิดหน้านี้พร้อมกัน)</div>';return h}
 const need=gNeed(g.lv);let h=SROW(emblem(g.name),'<span class="gold">'+esc(g.name)+'</span> Lv '+g.lv,g.master?'ผู้ก่อตั้ง':'สมาชิก')+bar(need?(g.exp-gNeed(g.lv-1))/(need-gNeed(g.lv-1))*100:100,'#7fd8ff','EXP กิลด์ '+g.exp+(need?'/'+need:' (MAX)'));
 h+='<div class="sec">ส่วนแบ่ง EXP ให้กิลด์: '+[0,5,10,20,30].map(t=>'<button class="b '+(g.tax===t?'on':'')+'" data-a="s_g:tax:'+t+'">'+t+'%</button>').join('')+'</div>';
 h+='<div class="sec"><b>สกิลกิลด์</b> <span class="mute small">แต้มคงเหลือ '+gPts()+'</span></div>';
 for(const k in GSK){const l=g.sk[k]|0;h+=SROW(null,GSK[k][0]+' Lv '+l+'/5',null,gPts()>0&&l<5?SB('s_g:sk:'+k,'+'):'')}
 const mem=[...G.gmem.values()].filter(m=>m.gd===g.name);h+='<div class="sec"><b>สมาชิกออนไลน์ ('+(mem.length+1)+')</b></div><div class="small">'+esc(me.name)+' (คุณ)</div>'+mem.map(m=>'<div class="small">'+esc(m.n)+' · '+JOBS[m.job].th+' Lv'+m.bl+'</div>').join('');
 const c=G.castle;h+='<div class="sec"><b>🏰 ป้อมออบซิเดียน</b><br><span class="small">'+(c?'ผู้ครอง: <b class="gold">'+esc(c.gd)+'</b> (ยึดโดย '+esc(c.by)+')':'ยังไม่มีผู้ครอง')+'</span></div>';
 h+='<div class="inl">'+(c&&c.gd===g.name?SB('s_g:rev','รับรายได้ป้อม'):'')+SB('s_g:leave','ออกจากกิลด์','g')+'</div><div class="mute small sec">แชทกิลด์: /g ข้อความ · EXP กิลด์ซิงก์ระหว่างสมาชิกที่ออนไลน์</div>';return h}
SYS.act.s_g=p=>{const g=me.guild;
 if(p[1]==='create'){const m=guildCreate($('gnm')?$('gnm').value:'');if(m)toast(m)}
 else if(p[1]==='join')guildJoin(decodeURIComponent(p[2]));
 else if(p[1]==='tax'&&g)g.tax=+p[2];
 else if(p[1]==='sk'&&g&&gPts()>0&&GSK[p[2]]&&(g.sk[p[2]]|0)<5){g.sk[p[2]]=(g.sk[p[2]]|0)+1;calc()}
 else if(p[1]==='leave'&&g){me.guild=null;calc();uiChat('ออกจากกิลด์แล้ว','#b8a8d8')}
 else if(p[1]==='rev'&&g&&G.castle&&G.castle.gd===g.name){if(Date.now()-(me.lastRev|0)<300000){toast('รับได้ทุก 5 นาที (เหลือ '+Math.ceil((300000-(Date.now()-me.lastRev))/1000)+' วิ)');return}me.lastRev=Date.now();me.zeny+=3000;g.exp+=500;g.lv=gLv(g.exp);SYS.gAcc+=500;toast('รับรายได้ป้อม 3000 cr')}};

/* ---------- market stall ---------- */
function rMarket(){let h='<div class="inl">'+SB('s_m:setup','🏪 จัดการร้านของฉัน')+'<span class="mute small">'+(me.vend.on?'<b class="gold">เปิดร้านอยู่</b>':'ปิดอยู่')+'</span></div>';
 const l=[...(G.vendors||new Map())];h+='<div class="sec"><b>ร้านค้าผู้เล่น ('+l.length+')</b></div>';
 if(!l.length)h+='<div class="mute small">ยังไม่มีร้านเปิดอยู่ (ต้องมีผู้เล่นอื่นออนไลน์)</div>';
 for(const[u,v]of l){h+='<div class="sec"><b>'+esc(v.n)+'</b> — '+esc(v.title||'ร้านค้า')+'</div>';v.items.forEach((s,i)=>{h+=SROW(itemIcon(s.id),esc(itemName(s)),'ราคา '+s.price+' cr'+(s.q>1?' · เหลือ '+s.q:''),SB('s_m:buy:'+u+':'+i+':1','ซื้อ'))})}
 return h+'<div class="mute small sec">ผู้ซื้อจ่ายเงินล่วงหน้า ผู้ขายต้องออนไลน์ถึงจะส่งของ (หัก '+VEND_TAX*100+'%)</div>'}
function vendDlg(msg){let h=(msg?'<div class="sec gold">'+esc(msg)+'</div>':'')+'<div class="inl">ชื่อร้าน <input id="vt" value="'+esc(me.vend.title)+'" maxlength="24" style="width:150px">'+SB('s_v:toggle',me.vend.on?'ปิดร้าน':'เปิดร้าน')+'</div>';
 h+='<div class="sec"><b>สินค้าในร้าน</b></div>'+(me.vend.items.map((s,i)=>SROW(itemIcon(s.id),esc(itemName(s))+(s.q>1?' ×'+s.q:''),s.price+' cr',SB('s_v:cancel:'+i,'เก็บคืน'))).join('')||'<div class="mute small">ว่าง</div>');
 h+='<div class="sec"><b>ลงสินค้าจากช่องเก็บของ</b></div>';
 me.inv.forEach((it,i)=>{const d=D(it);h+='<div class="row">'+icon(itemIcon(it.id))+'<div class="grow small">'+esc(itemName(it))+(it.q>1?' ×'+it.q:'')+'</div><input id="vp'+i+'" value="'+Math.max(1,d.price)+'" style="width:64px">'+SB('s_v:list:'+i,'ลง')+'</div>'});
 dlg('🏪 ร้านค้าของฉัน',h,true)}
SYS.act.s_m=p=>{if(p[1]==='setup')sdlg(vendDlg);else if(p[1]==='buy')vendBuy(p[2],+p[3],+p[4])};
SYS.act.s_v=p=>{const v=me.vend;if($('vt'))v.title=sstr($('vt').value,24);
 if(p[1]==='toggle'){v.on=!v.on;if(v.on&&!v.items.length){v.on=false;return vendDlg('ลงสินค้าก่อนเปิดร้าน')}vendDlg(v.on?'เปิดร้านแล้ว':'ปิดร้านแล้ว')}
 else if(p[1]==='list'){const i=+p[2],it=me.inv[i];if(!it)return;if(v.items.length>=12)return vendDlg('ร้านเต็ม (12 รายการ)');const pr=snum($('vp'+i).value,1,1e8),q=it.q;me.inv.splice(i,1);calc();
  const e=stackable(D(it))&&v.items.find(s=>s.id===it.id&&s.price===pr);if(e)e.q+=q;else v.items.push({id:it.id,q,ref:it.ref|0,cards:it.cards||[],star:it.star,pet:it.pet,price:pr});vendDlg('ลงขาย '+D(it).n)}
 else if(p[1]==='cancel'){const s=v.items[+p[2]];if(!s)return;v.items.splice(+p[2],1);giveItem({id:s.id,q:s.q,ref:s.ref,cards:s.cards||[],star:s.star,pet:s.pet});if(!v.items.length)v.on=false;vendDlg('เก็บคืนแล้ว')}};

/* ---------- instance: Echo Trial ---------- */
const ITIER=[{mobs:['gloop','sproutling','burrowkin'],boss:'burrowkin',elite:1},{mobs:['waspling','duskwolf','cavebat'],boss:'duskwolf',elite:1},{mobs:['sporecap','mossling','pikeman','ghoul'],boss:'hollowking'},{mobs:['cinderimp','magmaslug','scorpion','ashwraith'],boss:'infernalwyrm'}];
const instTier=()=>me.bl<12?0:me.bl<22?1:me.bl<36?2:3;
function instEnter(){const cd=(me.instCd|0)-Date.now();if(cd>0)return'คูลดาวน์อีก '+Math.ceil(cd/1000)+' วินาที';if(me.zeny<INST_FEE)return'ต้องใช้ '+INST_FEE+' Crowns';
 me.zeny-=INST_FEE;me.instCd=Date.now()+120000;G.inst={tier:instTier(),wave:0,left:0,t:G.T+600,done:false,started:false};closeDlg();loadMap('inst',20,33);netPresenceNow();return''}
function instMob(id,x,y,o){const m=spawnMob(id,x,y),d=Object.assign({},m.def);d.atk=[Math.round(d.atk[0]*o.a),Math.round(d.atk[1]*o.a)];d.exp=Math.round(d.exp*o.e);d.jexp=Math.round(d.jexp*o.e);d.sight=900;d.mode='a';d.mvp=0;d.mvpDrops=[];d.spd=Math.max(d.spd,70);
 if(o.name)d.n=o.name;m.def=d;m.hp=m.mhp=Math.round(m.mhp*o.h);if(o.big)m.r*=1.25;m.inst=true;m.state='chase';m.agro=true;G.mobs.push(m);return m}
function instNext(){const I_=G.inst;I_.started=true;I_.wave++;const T=ITIER[I_.tier],seen=floodReach(MAPS.inst.start),spots=[];
 for(let y=3;y<G.H-3;y++)for(let x=3;x<G.W-3;x++)if(seen[y*G.W+x]&&Math.hypot(x-20,y-33)>8)spots.push([x,y]);
 const pick=()=>spots[ri(0,spots.length-1)];
 if(I_.wave<=3){const n=4+I_.wave*3;I_.left=n;for(let i=0;i<n;i++){const[x,y]=pick();instMob(T.mobs[ri(0,T.mobs.length-1)],x*TS+16,y*TS+16,{a:1.15,h:1.4,e:1.6})}uiChat('⚔ คลื่นที่ '+I_.wave+'/3 — กำจัดมอนสเตอร์ '+n+' ตัว','#bfe4ff');toast('คลื่นที่ '+I_.wave)}
 else{I_.left=1;const[x,y]=pick(),b=MOBS[T.boss];const m=T.elite?instMob(T.boss,x*TS+16,y*TS+16,{a:1.6,h:7,e:5,name:'Elite '+b.n,big:1}):instMob(T.boss,x*TS+16,y*TS+16,{a:.8,h:.45,e:.5,big:0});I_.boss=m;
  for(let i=0;i<3;i++){const[x2,y2]=pick();instMob(T.mobs[ri(0,T.mobs.length-1)],x2*TS+16,y2*TS+16,{a:1.15,h:1.4,e:1})}
  uiChat('👑 บอสปรากฏ: '+m.def.n+'!','#ffd24a');toast('บอสปรากฏ!')}
 SYS.instInfo=G.inst}
function instKill(m){const I_=G.inst;if(!I_||I_.done)return;
 if(I_.boss){if(m===I_.boss){I_.done=true;const lv=m.def.lv,t=I_.tier;gainExp(lv*lv*5*RATES.base,lv*lv*3*RATES.job);me.zeny+=lv*250;addItem('echo_shard',3+t);if(Math.random()<.25)addItem('star_crumb',1);me.ic=(me.ic|0)+1;
   uiChat('🏆 ผ่านห้องทดสอบเอคโค่! ได้ Echo Shard ×'+(3+t)+' และ '+lv*250+' cr — เดินไปที่ประตูด้านล่างเพื่อกลับเมือง','#ffd24a');toast('🏆 ผ่านด่าน!');sprFx('levelup',me.x,me.y-20,140,1,0,true);saveGame()}return}
 I_.left--;if(I_.left<=0)setTimeout(()=>{if(G.inst===I_&&G.id==='inst')instNext()},1200)}

/* ---------- ascension ---------- */
const canAscend=()=>me.bl>=MAXBASE&&JOBS[me.job].tier>=2&&me.jl>=JOBS[me.job].maxJ&&(me.reb|0)<3;
function ascend(){if(!canAscend())return;me.reb=(me.reb|0)+1;me.bl=1;me.bxp=0;me.jl=1;me.jxp=0;me.job='initiate';me.jobs=['initiate'];me.st={str:1,agi:1,vit:1,int:1,dex:1,luk:1};me.stp=48+60*me.reb;me.skp=0;me.skills={};me.hot=me.hot.map(h=>h&&h.t==='skill'?null:h);
 calc();me.hp=P.maxhp;me.sp=P.maxsp;buildHot();sprFx('levelup',me.x,me.y-20,200,1.2,0,true);uiChat('🌟 เกิดใหม่ครั้งที่ '+me.reb+'! โบนัสถาวร HP/SP/สเตตัสเพิ่มขึ้น','#ffd24a');toast('🌟 เกิดใหม่!');saveGame()}

/* ---------- achievements & bounty ---------- */
const ACH=[['k100','ผู้ล่ามือใหม่','ปราบมอนสเตอร์ 100 ตัว',()=>me.kills>=100],['k1000','นักล่าตัวยง','ปราบ 1,000 ตัว',()=>me.kills>=1000],['k5000','ตำนานผู้ล่า','ปราบ 5,000 ตัว',()=>me.kills>=5000],
 ['l10','ก้าวแรก','Base Lv 10',()=>me.bl>=10],['l30','นักผจญภัย','Base Lv 30',()=>me.bl>=30],['l60','จุดสูงสุด','Base Lv 60',()=>me.bl>=MAXBASE],['t2','ผู้เชี่ยวชาญ','เปลี่ยนเป็นอาชีพขั้นสอง',()=>JOBS[me.job].tier>=2],
 ['c1','ช่างฝึกหัด','คราฟต์สำเร็จ 1 ครั้ง',()=>me.crafted>=1],['c25','ช่างฝีมือ','คราฟต์สำเร็จ 25 ครั้ง',()=>me.crafted>=25],['p1','เพื่อนสัตว์','เชื่องสัตว์เลี้ยงตัวแรก',()=>me.tamed>=1],['p2','ซื่อสัตย์','สัตว์เลี้ยงสนิทระดับซื่อสัตย์',()=>!!me.pet&&me.pet.int>=910],
 ['h10','นักเล่นแร่','โฮมุนคูลัส Lv 10',()=>!!me.hom&&me.hom.lv>=10],['i1','ผู้ผ่านการทดสอบ','ผ่านห้องทดสอบเอคโค่',()=>me.ic>=1],['i10','ผู้พิชิตเอคโค่','ผ่านห้องทดสอบ 10 ครั้ง',()=>me.ic>=10],
 ['g1','พี่น้องร่วมกิลด์','เข้าร่วมหรือก่อตั้งกิลด์',()=>!!me.guild],['cs','ผู้ยึดป้อม','ยึดป้อมออบซิเดียน',()=>me.castles>=1],['m5','พ่อค้าเร่','ขายของในตลาด 5 ครั้ง',()=>me.sold>=5],
 ['b10','นักล่าค่าหัว','ล่าค่าหัวสำเร็จ 10 ครั้ง',()=>me.btyDone>=10],['mv1','นักล่า MVP','ปราบ MVP',()=>me.mvpk>=1],['r1','เกิดใหม่','เกิดใหม่ครั้งแรก',()=>me.reb>=1]];
function achCheck(){for(let i=0;i<ACH.length;i++){const a=ACH[i];if(!me.ach.includes(a[0])&&a[3]()){me.ach.push(a[0]);const r=300*(i+1);me.zeny+=r;uiChat('🏅 ความสำเร็จ: "'+a[1]+'" — รับ '+r+' cr (+1 ATK, +15 HP ถาวร)','#ffd24a');toast('🏅 '+a[1]);sprFx('levelup',me.x,me.y-20,100,.8,0,true);calc();uiDirty()}}}
function bountyRoll(){const l=Object.values(MOBS).filter(m=>!m.boss&&m.id!=='emperium');let c=l.filter(m=>Math.abs(m.lv-me.bl)<=8);if(!c.length)c=l.sort((a,b)=>Math.abs(a.lv-me.bl)-Math.abs(b.lv-me.bl)).slice(0,3);
 const d=c[ri(0,c.length-1)],n=ri(15,30);me.bty={mob:d.id,n,k:0,exp:Math.floor(d.exp*n*RATES.base*1.4),jexp:Math.floor(d.jexp*n*RATES.job*1.4),gold:d.lv*n*9}}

/* ---------- windows ---------- */
function rComp(){let h='';const p=me.pet;
 h+='<div class="sec"><b>🐾 สัตว์เลี้ยง</b></div>';
 if(!p)h+='<div class="mute small">ยังไม่มี · ซื้อ Taming Lure จาก Beastmaster Kio แล้วใช้กับมอนสเตอร์</div>';
 else{const r=MOBS[p.mob].race,b=PETB[r]||PETB.brute;h+=SROW(null,esc(p.name)+' Lv '+p.lv,petTier(p)+' · '+MOBS[p.mob].race)+bar(p.int/10,'#ff9ad0','สนิท '+p.int+'/1000')+bar(p.hun,'#e0b84a','ความอิ่ม '+p.hun)+'<div class="mute small">โบนัส (สนิท ≥750): '+Object.entries(b).map(([k,v])=>k+' +'+v).join(', ')+' · ต่อสู้เมื่อสนิท ≥250</div><div class="inl">'+SB('s_c:pfeed','ให้อาหาร ('+countItem('pet_food')+')')+SB('s_c:ptog',p.out?'เก็บเข้า':'เรียกออก')+SB('s_c:pegg','คืนเป็นไข่')+SB('s_c:pdel','ปล่อย','g')+'</div>'}
 const hm=me.hom;h+='<div class="sec"><b>⚗ โฮมุนคูลัส</b></div>';
 if(!hm)h+='<div class="mute small">ยังไม่มี · ซื้อ Soul Vessel จาก Alchemist Nyx</div>';
 else{const T=HOMT[hm.t];h+=SROW(null,T.th+' Lv '+hm.lv,T.d)+bar(hm.xp/(hm.lv*70)*100,'#9fffd0','EXP '+hm.xp+'/'+hm.lv*70)+bar(hm.hun,'#e0b84a','ความอิ่ม '+hm.hun)+'<div class="inl">'+SB('s_c:hfeed','ให้อาหาร ('+countItem('hom_food')+')')+SB('s_c:htog',hm.out?'เก็บเข้า':'เรียกออก')+SB('s_c:hdel','ทิ้ง','g')+'</div>'}
 const m=me.merc;h+='<div class="sec"><b>⚔ ทหารรับจ้าง</b></div>';
 h+=m?SROW(null,MERCT[m.t].th,'สัญญาเหลือ '+Math.ceil(m.left/60)+' นาที')+'<div class="inl">'+SB('s_c:mdel','ปลดประจำการ','g')+'</div>':'<div class="mute small">ยังไม่ได้จ้าง · คุยกับ Broker Dag</div>';
 return h}
SYS.act.s_c=p=>{const k=p[1],pt=me.pet,hm=me.hom;
 if(k==='pfeed'&&pt){const i=me.inv.findIndex(x=>x.id==='pet_food');if(i<0)return toast('ไม่มี Critter Biscuit');feedPet(i)}
 else if(k==='ptog'&&pt){pt.out=!pt.out;calc()}
 else if(k==='pegg'&&pt){if(addItem('pet_egg',1,{pet:pt.mob,ps:{name:pt.name,int:pt.int,hun:pt.hun,lv:pt.lv,xp:pt.xp,out:true}})){me.pet=null;delete G.rt.pet;calc();toast('เก็บเป็นไข่แล้ว')}}
 else if(k==='pdel'&&pt){me.pet=null;delete G.rt.pet;calc();toast('ปล่อยสัตว์เลี้ยงแล้ว')}
 else if(k==='hfeed'&&hm){const i=me.inv.findIndex(x=>x.id==='hom_food');if(i<0)return toast('ไม่มี Alchemist Pellet');hm.hun=Math.min(100,hm.hun+35);removeItem(i,1)}
 else if(k==='htog'&&hm){hm.out=!hm.out;calc()}
 else if(k==='hdel'&&hm){me.hom=null;delete G.rt.hom;calc();toast('ปล่อยโฮมุนคูลัสแล้ว')}
 else if(k==='mdel'){me.merc=null;delete G.rt.merc}};
function rAch(){const b=me.bty;let h='<div class="sec"><b>🎯 ภารกิจล่าค่าหัว</b></div>';
 h+=b?SROW(null,'ล่า '+MOBS[b.mob].n+' '+Math.min(b.k,b.n)+'/'+b.n,'รางวัล '+b.exp+' EXP · '+b.gold+' cr')+bar(b.k/b.n*100,'#e0463d',b.k+'/'+b.n):'<div class="mute small">ไม่มีภารกิจ · รับที่กระดานประกาศ (Bounty Board)</div>';
 h+='<div class="sec"><b>🏅 ความสำเร็จ '+me.ach.length+'/'+ACH.length+'</b> <span class="mute small">ฉายา: '+(me.title?esc(me.title):'-')+'</span></div>';
 for(const a of ACH){const ok=me.ach.includes(a[0]);h+='<div class="row" style="opacity:'+(ok?1:.45)+'"><div class="grow"><b>'+(ok?'✅ ':'🔒 ')+a[1]+'</b><div class="mute small">'+a[2]+'</div></div>'+(ok?SB('s_a:title:'+a[0],me.title===a[1]?'ใช้อยู่':'ใช้ฉายา'):'')+'</div>'}
 return h}
SYS.act.s_a=p=>{if(p[1]==='title'){const a=ACH.find(x=>x[0]===p[2]);if(a&&me.ach.includes(a[0]))me.title=me.title===a[1]?'':a[1]}};
function rSys(){const L=[['comp','🐾','สหาย','O'],['guild','🛡','กิลด์','U'],['market','🏪','ตลาด','M'],['ach','🏅','ความสำเร็จ','H']];
 let h='<div class="grid2">'+L.map(l=>'<button class="b" style="padding:14px 6px;font-size:14px" data-a="win:'+l[0]+'">'+l[1]+' '+l[2]+' <span class="mute small">'+l[3]+'</span></button>').join('')+'</div>';
 h+='<div class="sec small mute">เกิดใหม่: <b class="gold">'+(me.reb|0)+'/3</b> · ผ่านห้องทดสอบ: '+(me.ic|0)+' · คราฟต์: '+(me.crafted|0)+' · ป้อม: '+(G.castle?esc(G.castle.gd):'ว่าง')+'</div>';
 h+='<div class="sec small mute">NPC ในเมือง: Kio (สัตว์เลี้ยง) · Nyx (โฮมุนคูลัส) · Hale (คราฟต์/ปรุงยา/ทำอาหาร) · Sera (กิลด์) · Orrin (ห้องทดสอบ/ป้อม/เกิดใหม่) · Dag (ทหารรับจ้าง) · กระดานประกาศ</div>';return h}
Object.assign(WDEF,{comp:{t:'สหาย',w:330,r:rComp,x:80,y:100},guild:{t:'กิลด์',w:330,r:rGuild,x:120,y:90,static:true},market:{t:'ตลาดผู้เล่น',w:340,r:rMarket,x:160,y:100},ach:{t:'ความสำเร็จ & ค่าหัว',w:340,r:rAch,x:200,y:80},sys:{t:'เมนูระบบ',w:300,r:rSys,x:240,y:110}});

/* ---------- NPC dialogs ---------- */
SYS.act.s_buy=p=>{const id=p[1],n=+p[2]||1,pr=buyPrice(id)*n;if(me.zeny<pr)return sredo('Crowns ไม่พอ');if(addItem(id,n)){me.zeny-=pr;beep(700,.06);sredo('ซื้อ '+ITEMS[id].n+' ×'+n)}};
const shopRows=ids=>ids.map(id=>SROW(itemIcon(id),ITEMS[id].n,(ITEMS[id].d||'')+' · '+buyPrice(id)+' cr',SB('s_buy:'+id+':1','ซื้อ'))).join('');
const msgBar=m=>m?'<div class="sec gold">'+esc(m)+'</div>':'';
SYS.npc.beast=m=>dlg('🐾 Beastmaster Kio',msgBar(m)+'<div class="mute small sec">"เชื่องมอนสเตอร์ธรรมดา แล้วฟักไข่ให้เป็นเพื่อนคู่ใจ ยิ่งสนิทยิ่งได้โบนัส"</div>'+shopRows(['lure','pet_food'])+'<div class="inl sec">'+SB('win:comp','เปิดหน้าต่างสหาย')+'</div>');
SYS.npc.alch=m=>dlg('⚗ Alchemist Nyx',msgBar(m)+'<div class="mute small sec">"วิญญาณจะกลายเป็นโฮมุนคูลัสแบบสุ่ม: Lif, Amistr, Filir หรือ Vanilmirth"</div>'+shopRows(['vessel','hom_food'])+(me.hom?'':'<div class="inl sec">'+(countItem('vessel')?SB('s_al:make','⚗ สร้างโฮมุนคูลัส'):'<span class="mute small">ต้องมี Soul Vessel</span>')+'</div>')+'<div class="inl sec">'+SB('win:comp','เปิดหน้าต่างสหาย')+'</div>');
SYS.act.s_al=p=>{if(p[1]==='make'){if(me.hom)return sredo('มีอยู่แล้ว');if(!summonHom())return sredo('ไม่มี Soul Vessel');sredo('สร้างสำเร็จ: '+HOMT[me.hom.t].th)}};
SYS.npc.craft=m=>{const t=UI.tab.craft||'forge';let h=msgBar(m)+'<div class="tabs">'+[['forge','ตีอาวุธ/เกราะ'],['brew','ปรุงยา'],['cook','ทำอาหาร']].map(([k,n])=>'<button class="'+(t===k?'on':'')+'" data-a="s_cr:tab:'+k+'">'+n+'</button>').join('')+'</div>';
 h+='<div class="small mute sec">โอกาสสำเร็จ '+Math.round(craftChance(t))+'% (DEX/LUK/Job Lv'+(['artisan','forgemaster'].includes(me.job)?'/อาชีพช่าง':'')+') · ล้มเหลวเสียวัตถุดิบ · Star Crumb ในคลัง: '+countItem('star_crumb')+'</div>';
 RECIPES[t].forEach((r,i)=>{const[out,mats,fee,qty]=r,d=ITEMS[out],ok=Object.keys(mats).every(k=>countItem(k)>=mats[k])&&me.zeny>=fee;
  const mt=Object.keys(mats).map(k=>'<span style="color:'+(countItem(k)>=mats[k]?'#9fe8b0':'#ff9a9a')+'">'+ITEMS[k].n+' '+countItem(k)+'/'+mats[k]+'</span>').join(' · ');
  h+=SROW(itemIcon(out),d.n+(qty>1?' ×'+qty:''),(d.d||'')+(d.atk?' ATK '+d.atk:'')+(d.def?' DEF '+d.def:'')+'<br>'+mt+' · '+fee+' cr',ok?SB('s_cr:do:'+t+':'+i+':0','ทำ')+(d.type==='weapon'&&countItem('star_crumb')?SB('s_cr:do:'+t+':'+i+':1','★ทำ'):''):'')});
 dlg('🔨 Artisan Hale',h+'<div class="inl sec">'+shopRows(['star_crumb'])+'</div>',true)};
SYS.act.s_cr=p=>{if(p[1]==='tab'){UI.tab.craft=p[2];return sredo()}if(p[1]==='do')sredo(craftDo(p[2],+p[3],p[4]==='1'))};
SYS.npc.guild=m=>{openWin('guild');UI.sysDlg=null;closeDlg()};
SYS.npc.merc=m=>{let h=msgBar(m)+'<div class="mute small sec">"จ้างได้ครั้งละ 1 คน สัญญา 10 นาที ราคาขึ้นกับเลเวลของคุณ"</div>';
 for(const k in MERCT){const T=MERCT[k],c=T.cost+me.bl*40;h+=SROW(null,T.th,T.d+' · ระยะ '+T.rng+' · '+c+' cr',me.merc?'':SB('s_mc:hire:'+k,'จ้าง'))}
 dlg('⚔ Broker Dag',h+(me.merc?'<div class="mute small sec">คุณมีทหารรับจ้างอยู่แล้ว ('+MERCT[me.merc.t].th+')</div>':''))};
SYS.act.s_mc=p=>{if(p[1]==='hire'){const T=MERCT[p[2]];if(!T||me.merc)return;const c=T.cost+me.bl*40;if(me.zeny<c)return sredo('Crowns ไม่พอ');me.zeny-=c;me.merc={t:p[2],left:600};sredo('จ้าง '+T.th+' สำเร็จ')}};
SYS.npc.board=m=>{const b=me.bty;let h=msgBar(m);
 if(!b)h+='<div class="mute small sec">ยังไม่มีภารกิจ</div>'+SB('s_b:new','รับภารกิจล่าค่าหัว');
 else{const done=b.k>=b.n;h+=SROW(null,'ล่า '+MOBS[b.mob].n+' '+Math.min(b.k,b.n)+'/'+b.n,'รางวัล '+b.exp+' EXP · '+b.jexp+' Job EXP · '+b.gold+' cr')+'<div class="inl sec">'+(done?SB('s_b:claim','รับรางวัล'):'')+SB('s_b:new','สุ่มภารกิจใหม่','g')+'</div>'}
 dlg('🎯 กระดานประกาศล่าค่าหัว',h+'<div class="inl sec">'+SB('win:ach','ดูความสำเร็จ')+'</div><div class="mute small">เสร็จแล้วรับภารกิจใหม่ได้ไม่จำกัด · นับเฉพาะมอนสเตอร์นอกห้องทดสอบ</div>')};
SYS.act.s_b=p=>{if(p[1]==='new'){bountyRoll();sredo('รับภารกิจใหม่')}else if(p[1]==='claim'&&me.bty&&me.bty.k>=me.bty.n){const b=me.bty;gainExp(b.exp,b.jexp);me.zeny+=b.gold;me.btyDone=(me.btyDone|0)+1;me.bty=null;beep(900,.15);sredo('รับรางวัลแล้ว (+'+b.exp+' EXP)')}};
SYS.npc.inst=m=>{let h=msgBar(m);const t=instTier();
 h+=SROW(null,'🌀 ห้องทดสอบเอคโค่ (เดี่ยว)','3 คลื่น + บอส ในเวลา 10 นาที · ระดับ '+['I','II','III','IV'][t]+' ตามเลเวล · ค่าเข้า '+INST_FEE+' cr · ได้ Echo Shard',SB('s_i:enter','เข้า'));
 h+=SROW(null,'🏰 ป้อมออบซิเดียน (สงครามกิลด์)','ทำลาย Emperium เพื่อยึดป้อม ต้องมีกิลด์ · ผู้ครอง: '+(G.castle?esc(G.castle.gd):'ว่าง'),SB('s_i:castle','เดินทาง'));
 const ca=canAscend();h+=SROW(null,'🌟 เกิดใหม่ ('+(me.reb|0)+'/3)','ต้อง Base Lv '+MAXBASE+' · อาชีพขั้นสอง Job Lv สูงสุด · รีเซ็ตเป็น Initiate ได้โบนัสถาวร (HP/SP +, สเตตัสทั้งหมด +2, แต้มเริ่มต้น +60)',ca?SB('s_i:asc','เกิดใหม่','g'):'<span class="mute small">ยังไม่ถึงเงื่อนไข</span>');
 dlg('🌀 Warden Orrin',h,true)};
SYS.act.s_i=p=>{if(p[1]==='enter'){const m=instEnter();if(m)sredo(m)}
 else if(p[1]==='castle'){closeDlg();loadMap('castle',26,47);netPresenceNow();uiChat('🏰 เข้าสู่ป้อมออบซิเดียน — ทำลาย Emperium ที่กลางป้อม (ผู้ครองจะได้โบนัสกิลด์)','#ffd24a')}
 else if(p[1]==='asc'){if(canAscend()){ascend();sredo('เกิดใหม่สำเร็จ!')}}};
