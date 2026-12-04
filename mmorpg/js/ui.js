'use strict';
/* ===== UI: HUD, windows, NPC dialogs, chat, admin panel, character creation ===== */
const UI={wins:{},z:10,tab:{inv:'all',shop:'buy',adm:'char'},lastHud:0,lastWin:0,toastT:0,bannerT:0,msg:''};
const icon=(src,cls)=>'<img class="ic '+(cls||'')+'" src="'+src+'" alt="">';
function toast(s){const t=$('toast');t.textContent=s;t.classList.add('on');UI.toastT=2.6}
function uiChat(t,col){const l=$('log'),d=document.createElement('div');d.textContent=t;if(col)d.style.color=col;l.appendChild(d);while(l.children.length>60)l.removeChild(l.firstChild);l.scrollTop=l.scrollHeight}
function uiAnnounce(n,t){const b=$('banner');b.innerHTML='<b>'+esc(n)+'</b> '+esc(t);b.classList.add('on');UI.bannerT=7;uiChat('📢 ['+n+'] '+t,'#ffd24a');beep(660,.2,.05)}
function uiDirty(){UI.dirty=true}
function uiShowDeath(v){$('death').classList.toggle('on',v)}
uiMapChanged=function(){const m=G.def;$('mapname').textContent=m.th;const z=$('zone');z.textContent=m.th+'  ·  '+m.n;z.classList.add('on');setTimeout(()=>z.classList.remove('on'),2600);uiDirty()};

/* ---------- Chat commands ---------- */
function handleChat(v){v=v.trim();if(!v)return;
 if(v.toLowerCase()==='/stefan095'){me.gm=true;$('gmbtn').style.display='';openWin('adm');uiChat('🔓 ปลดล็อกเมนูแอดมินแล้ว (กด G เพื่อเปิด/ปิด)','#ffd24a');return}
 const low=v.toLowerCase();
 if(low==='/help'){uiChat('คำสั่ง: /p ข้อความ (แชทปาร์ตี้) · /w ชื่อ ข้อความ (กระซิบ) · /r ตอบกลับ · /party ชื่อ (เข้า/สร้างปาร์ตี้) · /leave · /sit · /where · /stuck (กลับจุดเซฟ) · /time','#b8a8d8');return}
 if(low.startsWith('/party ')){me.pt=v.slice(7).trim().slice(0,16);uiChat('เข้าร่วมปาร์ตี้ "'+me.pt+'" (คนที่พิมพ์ชื่อเดียวกันจะอยู่ปาร์ตี้เดียวกัน)','#9fe8b0');netPresenceNow();uiDirty();return}
 if(low==='/leave'){me.pt='';uiChat('ออกจากปาร์ตี้','#9fe8b0');netPresenceNow();uiDirty();return}
 if(low==='/sit'){me.sit=!me.sit;return}
 if(low==='/where'){uiChat('ตำแหน่ง '+G.def.th+' ('+Math.floor(me.x/TS)+','+Math.floor(me.y/TS)+')','#b8a8d8');return}
 if(low==='/time'){uiChat('เวลาเล่น '+Math.floor(G.T/60)+' นาที · ปราบมอนสเตอร์ '+me.kills+' ตัว','#b8a8d8');return}
 if(low==='/stuck'){const s=me.save;loadMap(s.map,s.x,s.y);netPresenceNow();return}
 if(low.startsWith('/p ')){if(!me.pt){uiChat('ยังไม่ได้อยู่ในปาร์ตี้ (/party ชื่อ)','#ff9a9a');return}const t=v.slice(3);uiChat('[ปาร์ตี้] '+me.name+': '+t,'#9fe8b0');netChat({ch:'party',pt:me.pt,t});return}
 if(low.startsWith('/w ')){const m=v.slice(3).match(/^(\S+)\s+(.+)$/);if(!m){uiChat('รูปแบบ: /w ชื่อ ข้อความ','#ff9a9a');return}uiChat('[กระซิบถึง '+m[1]+'] '+m[2],'#ff9ae0');netChat({ch:'whisper',to:m[1],t:m[2]});return}
 if(low.startsWith('/r ')){if(!G.lastWhisper){uiChat('ยังไม่มีผู้กระซิบถึงคุณ','#ff9a9a');return}const t=v.slice(3);uiChat('[กระซิบถึง '+G.lastWhisper+'] '+t,'#ff9ae0');netChat({ch:'whisper',to:G.lastWhisper,t});return}
 if(low.startsWith('/ann ')&&me.gm){admAnnounce(v.slice(5));return}
 if(v[0]==='/'){uiChat('ไม่รู้จักคำสั่ง (พิมพ์ /help)','#ff9a9a');return}
 uiChat(me.name+': '+v,'#f4efe2');me.bubble={t:v,until:G.T+4};netChat({ch:'all',t:v});if(!G.room)uiChat('(ยังไม่มีผู้เล่นออนไลน์เชื่อมต่อ)','#776a90')}

/* ---------- Windows ---------- */
const WDEF={
 stat:{t:'สถานะตัวละคร',w:300,r:rStatus,x:20,y:90},
 inv:{t:'ช่องเก็บของ',w:340,r:rInv,x:340,y:90},
 equip:{t:'อุปกรณ์',w:300,r:rEquip,x:20,y:120},
 skill:{t:'สกิล',w:360,r:rSkills,x:420,y:80},
 party:{t:'ปาร์ตี้',w:280,r:rParty,x:200,y:140},
 adm:{t:'เมนูแอดมิน',w:360,r:rAdmin,x:60,y:60,static:true}
};
function openWin(id){let w=UI.wins[id];if(!w){const d=WDEF[id],el=document.createElement('div');el.className='win'+(id==='adm'?' gm':'');el.style.width=d.w+'px';el.style.left=Math.min(d.x,innerWidth-d.w-10)+'px';el.style.top=d.y+'px';
  el.innerHTML='<div class="wt"><span>'+d.t+'</span><button class="x" data-a="close:'+id+'">×</button></div><div class="wb"></div>';$('wins').appendChild(el);w=UI.wins[id]={el,body:el.querySelector('.wb'),last:''};
  const bar=el.querySelector('.wt');let ox=0,oy=0,drag=false;bar.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=true;ox=e.clientX-el.offsetLeft;oy=e.clientY-el.offsetTop;bar.setPointerCapture(e.pointerId);el.style.zIndex=++UI.z});
  bar.addEventListener('pointermove',e=>{if(drag){el.style.left=clamp(e.clientX-ox,0,innerWidth-60)+'px';el.style.top=clamp(e.clientY-oy,0,innerHeight-40)+'px'}});bar.addEventListener('pointerup',()=>drag=false);el.addEventListener('pointerdown',()=>el.style.zIndex=++UI.z)}
 w.el.style.display='';w.el.style.zIndex=++UI.z;w.open=true;w.last='';refreshWin(id,true)}
function closeWin(id){const w=UI.wins[id];if(w){w.el.style.display='none';w.open=false}}
function toggleWin(id){const w=UI.wins[id];if(w&&w.open)closeWin(id);else openWin(id)}
function refreshWin(id,force){const w=UI.wins[id];if(!w||!w.open)return;if(WDEF[id].static&&!force)return;const h=WDEF[id].r();if(h!==w.last||force){const st=w.body.scrollTop;w.body.innerHTML=h;w.body.scrollTop=st;w.last=h}}
function uiCloseAll(){for(const id in UI.wins)closeWin(id);closeDlg()}
function uiCloseMenus(){closeDlg()}
function uiHotkey(k){const m={c:'stat',i:'inv',e:'equip',k:'skill',p:'party'};if(m[k])toggleWin(m[k]);else if(k==='g'&&me.gm)toggleWin('adm')}

/* ---------- Window renderers ---------- */
function bar(p,c,txt){return'<div class="bar"><i style="width:'+clamp(p,0,100)+'%;background:'+c+'"></i><span>'+txt+'</span></div>'}
function rStatus(){const S=P.S,J=JOBS[me.job];
 let h='<div class="sec"><b>'+esc(me.name)+'</b> · '+J.th+' <span class="mute">('+J.n+')</span><br>Base Lv <b>'+me.bl+'</b> · Job Lv <b>'+me.jl+'</b>/'+J.maxJ+'</div>';
 h+=bar(me.bxp/baseNeed(me.bl)*100,'#e0b84a','Base '+me.bxp+'/'+baseNeed(me.bl))+bar(me.jxp/jobNeed(me.jl)*100,'#4a9be0','Job '+me.jxp+'/'+jobNeed(me.jl));
 h+='<div class="sec mute">แต้มสเตตัส: <b class="gold">'+me.stp+'</b> · แต้มสกิล: <b class="gold">'+me.skp+'</b></div><div class="grid2">';
 for(const k of STATS){const c=statCost(me.st[k]),bn=S[k]-me.st[k];h+='<div class="stat"><b>'+k.toUpperCase()+'</b> <span>'+me.st[k]+(bn?'<em class="up">+'+bn+'</em>':'')+'</span><button class="mini" '+(me.stp>=c?'':'disabled')+' data-a="stat:'+k+'" title="ใช้ '+c+' แต้ม">+</button></div>'}
 h+='</div><div class="grid2 small">';
 const rows=[['ATK',P.statAtk+'+'+Math.round(P.wAtk+P.B.atk)],['MATK',Math.floor(P.matkMin*(1+P.B.matkp/100))+'~'+Math.floor(P.matkMax*(1+P.B.matkp/100))+(P.wMatk?'+'+P.wMatk:'')],['DEF',P.def+'+'+P.softdef],['MDEF',P.mdef+'+'+P.softmdef],['HIT',P.hit],['FLEE',P.flee],['CRIT',P.crit],['ASPD',P.aspd],['MaxHP',P.maxhp],['MaxSP',P.maxsp],['น้ำหนัก',Math.floor(P.weight)+'/'+P.limit],['Crowns',me.zeny]];
 for(const[a,b]of rows)h+='<div><span class="mute">'+a+'</span> <b>'+b+'</b></div>';
 h+='</div><label class="chk"><input type="checkbox" data-a="autoloot" '+(G.autoLoot?'checked':'')+'> เก็บของอัตโนมัติ</label>';
 if(me.pt)h+='<div class="sec mute">ปาร์ตี้: <b class="green">'+esc(me.pt)+'</b></div>';
 return h}
function invRow(it,i){const d=D(it);const rar=d.type==='card'?'card':'';let b='';
 if(d.type==='use')b='<button class="mini" data-a="use:'+i+'">ใช้</button><button class="mini" data-a="hotitem:'+d.id+'" title="ใส่แถบลัด">▣</button>';
 else if(d.type==='card')b='<button class="mini" data-a="sock:'+i+'">เจาะ</button>';
 else if(d.slot)b='<button class="mini" data-a="equip:'+i+'">สวม</button>';
 return'<div class="row '+rar+'">'+icon(itemIcon(d.id))+'<div class="grow"><b>'+esc(itemName(it))+'</b>'+(it.q>1?' ×'+it.q:'')+'<div class="mute small">'+itemDesc(it)+'</div></div>'+b+'</div>'}
function itemDesc(it){const d=D(it);let s=[];if(d.atk&&d.slot==='weapon')s.push('ATK '+d.atk);if(d.matk)s.push('MATK '+d.matk);if(d.def&&d.slot!=='weapon')s.push('DEF '+d.def);if(d.mdef)s.push('MDEF '+d.mdef);if(d.wt)s.push(WPN_TH[d.wt]);if(d.ele)s.push('ธาตุ'+ELE_TH[d.ele]);if(d.slots)s.push('ช่อง '+it.cards.length+'/'+d.slots);if(d.req>1)s.push('Lv'+d.req);if(d.d&&!d.slot)s.push(d.d);s.push(d.w+'wt');
 if(it.cards.length)s.push('การ์ด: '+it.cards.map(c=>ITEMS[c].n).join(', '));return s.join(' · ')}
function rInv(){const t=UI.tab.inv;let h='<div class="tabs">'+[['all','ทั้งหมด'],['use','ใช้'],['equip','อุปกรณ์'],['etc','อื่นๆ']].map(([k,n])=>'<button class="'+(t===k?'on':'')+'" data-a="tab:inv:'+k+'">'+n+'</button>').join('')+'</div>';
 h+='<div class="sec">'+bar(P.wpct,P.wpct>=90?'#d9453d':P.wpct>=50?'#e0b84a':'#58d86a','น้ำหนัก '+Math.floor(P.weight)+'/'+P.limit)+'<span class="gold">🪙 '+me.zeny+' Crowns</span></div>';
 let c=0;me.inv.forEach((it,i)=>{const d=D(it);const ty=d.type==='use'||d.type==='ammo'?'use':d.slot?'equip':'etc';if(t!=='all'&&t!==ty&&!(t==='etc'&&d.type==='card'))return;h+=invRow(it,i);c++});
 if(!c)h+='<div class="mute sec">ไม่มีไอเทม</div>';return h}
function rEquip(){let h='<div class="eqgrid">';
 for(const s of EQ_SLOTS){const it=me.eq[s],lab=SLOT_TH[s.replace(/\d/,'')]+(s==='acc2'?' 2':s==='acc1'?' 1':'');
  h+='<div class="eqslot" '+(it?'data-a="unequip:'+s+'"':'')+'><div class="mute small">'+lab+'</div>'+(it?icon(itemIcon(it.id))+'<div class="small"><b>'+esc(itemName(it))+'</b></div>':'<div class="empty"></div>')+'</div>'}
 h+='</div><div class="mute small sec">คลิกอุปกรณ์เพื่อถอด · ตีบวก/เจาะการ์ดได้ที่ช่างตีเหล็กและช่องเก็บของ</div>';return h}
function rSkills(){let h='<div class="sec">แต้มสกิลคงเหลือ <b class="gold">'+me.skp+'</b></div>';
 for(const job of me.jobs){h+='<div class="jh">'+icon(jobIcon(job))+JOBS[job].th+'</div>';
  for(const id of JOB_SKILLS[job]||[]){const s=SKILLS[id],lv=me.skills[id]||0;const reqs=s.req.map(([r,l])=>SKILLS[r].n+' Lv'+l).join(', ');
   h+='<div class="row">'+icon(skillIcon(id),'big')+'<div class="grow"><b>'+s.n+'</b> <span class="gold">'+lv+'/'+s.max+'</span>'+(s.ele?' <span style="color:'+ELE_COL[s.ele]+'">●</span>':'')+'<div class="mute small">'+s.d+(s.t!=='passive'&&lv?' · SP '+s.sp(lv):'')+(s.cast?' · ร่าย '+(s.cast/1000).toFixed(1)+'s':'')+(reqs?' · ต้องการ '+reqs:'')+'</div></div>'+
    '<div class="col"><button class="mini" '+(canLearn(id)?'':'disabled')+' data-a="learn:'+id+'">+</button>'+(s.t!=='passive'&&lv?'<button class="mini" data-a="hotskill:'+id+'" title="ใส่แถบลัด">▣</button>':'')+'</div></div>'}}
 return h}
function rParty(){let h='<div class="sec">ปาร์ตี้ปัจจุบัน: <b class="green">'+(me.pt?esc(me.pt):'ไม่มี')+'</b></div><div class="mute small sec">ใส่ชื่อปาร์ตี้เดียวกันกับเพื่อน เพื่อแชร์ EXP (+20%/คน) ฮีล/บัฟเพื่อน และแชท /p</div><div class="inl"><input id="ptname" placeholder="ชื่อปาร์ตี้" maxlength="16" value="'+esc(me.pt)+'"><button class="b" data-a="ptset">เข้า/สร้าง</button><button class="b g" data-a="ptleave">ออก</button></div>';
 const mem=[...G.peers.values()].filter(p=>me.pt&&p.pt===me.pt);h+='<div class="sec"><b>สมาชิกออนไลน์</b></div><div class="row"><div class="grow"><b>'+esc(me.name)+'</b> (คุณ) Lv'+me.bl+'</div></div>';
 for(const p of mem)h+='<div class="row"><div class="grow"><b>'+esc(p.n)+'</b> Lv'+p.bl+' <span class="mute small">'+(MAPS[p.map]?MAPS[p.map].th:'?')+'</span></div></div>';
 h+='<div class="sec"><b>ผู้เล่นทั้งหมดในห้อง ('+(G.peers.size+1)+')</b></div>';for(const p of G.peers.values())h+='<div class="mute small">'+esc(p.n)+' · '+JOBS[p.job].th+' Lv'+p.bl+(p.pt?' · '+esc(p.pt):'')+'</div>';return h}

/* ---------- NPC dialogs ---------- */
function openDlg(h,wide){$('dbox').innerHTML=h;$('dbox').classList.toggle('wide',!!wide);$('dlg').classList.add('on');UI.dlgRe=null}
function closeDlg(){$('dlg').classList.remove('on')}
function dlg(title,body,wide){openDlg('<div class="dh">'+title+'<button class="x" data-a="closedlg">×</button></div><div class="db">'+body+'</div>',wide)}
function openNpc(n){UI.npc=n;({shop:shopDlg,storage:storDlg,job:jobDlg,heal:healDlg,smith:smithDlg,quest:questDlg})[n.id]()}
function shopDlg(msg){const t=UI.tab.shop;let h=(msg?'<div class="note">'+msg+'</div>':'<div class="mute small">ยินดีต้อนรับ! ราคาซื้อลด '+(P.B.disc||0)+'% · ราคาขายเพิ่ม '+(P.B.over||0)+'%</div>')+'<div class="tabs"><button class="'+(t==='buy'?'on':'')+'" data-a="tab:shop:buy">ซื้อ</button><button class="'+(t==='sell'?'on':'')+'" data-a="tab:shop:sell">ขาย</button></div><div class="sec gold">🪙 '+me.zeny+' Crowns</div>';
 if(t==='buy')for(const id of SHOP_STOCK){const d=ITEMS[id];h+='<div class="row">'+icon(itemIcon(id))+'<div class="grow"><b>'+d.n+'</b><div class="mute small">'+itemDesc({id,cards:[],q:1})+'</div></div><span class="gold">'+buyPrice(id)+'</span><button class="mini" data-a="buy:'+id+':1">×1</button><button class="mini" data-a="buy:'+id+':10">×10</button></div>'}
 else{let c=0;me.inv.forEach((it,i)=>{const d=D(it);if(!d.price)return;c++;h+='<div class="row">'+icon(itemIcon(d.id))+'<div class="grow"><b>'+esc(itemName(it))+'</b>'+(it.q>1?' ×'+it.q:'')+'</div><span class="gold">'+sellPrice(it)+'</span><button class="mini" data-a="sell:'+i+':1">ขาย 1</button>'+(it.q>1?'<button class="mini" data-a="sell:'+i+':'+it.q+'">ทั้งหมด</button>':'')+'</div>'});
  const loot=me.inv.map((it,i)=>[it,i]).filter(([it])=>D(it).type==='etc'&&!D(it).id.startsWith('ore'));if(loot.length)h+='<div class="inl"><button class="b" data-a="sellloot">ขายของดรอปทั้งหมด</button></div>';if(!c)h+='<div class="mute sec">ไม่มีของขาย</div>'}
 dlg('🛒 '+UI.npc.th,h,true)}
function storDlg(){let h='<div class="mute small">คลังเก็บของถาวร (ไม่นับน้ำหนัก) · '+me.stor.length+'/200 ช่อง</div><div class="two"><div><b>ช่องเก็บของ</b>';
 me.inv.forEach((it,i)=>{h+='<div class="row clk" data-a="dep:'+i+'">'+icon(itemIcon(it.id))+'<div class="grow">'+esc(itemName(it))+(it.q>1?' ×'+it.q:'')+'</div></div>'});
 h+='</div><div><b>คลัง</b>';me.stor.forEach((it,i)=>{h+='<div class="row clk" data-a="wd:'+i+'">'+icon(itemIcon(it.id))+'<div class="grow">'+esc(itemName(it))+(it.q>1?' ×'+it.q:'')+'</div></div>'});h+='</div></div><div class="mute small sec">คลิกไอเทมเพื่อย้าย (ย้ายทั้งกอง)</div>';dlg('📦 '+UI.npc.th,h,true)}
function jobDlg(msg){const J=JOBS[me.job],opts=jobChangeOptions();let h=(msg?'<div class="note">'+msg+'</div>':'')+'<p>อาชีพปัจจุบัน: <b>'+J.th+'</b> Job Lv '+me.jl+'/'+J.maxJ+'</p>';
 if(J.tier===2)h+='<p class="mute">คุณถึงอาชีพขั้นสูงสุดแล้ว</p>';
 else if(!opts.length)h+='<p class="mute">ต้องการ Job Lv '+(J.tier===0?10:20)+' เพื่อเปลี่ยนอาชีพ</p>';
 else{h+='<p>เลือกอาชีพใหม่ (Job Lv จะรีเซ็ต แต้มสกิลเดิมยังอยู่):</p>';for(const o of opts)h+='<div class="row">'+icon(jobIcon(o))+'<div class="grow"><b>'+JOBS[o].th+'</b> <span class="mute small">'+JOBS[o].n+' · อาวุธ: '+JOBS[o].w.map(w=>WPN_TH[w]).join(', ')+'</span></div><button class="b" data-a="job:'+o+'">เลือก</button></div>'}
 dlg('🎓 '+UI.npc.th,h)}
function healDlg(msg){dlg('🔥 '+UI.npc.th,(msg?'<div class="note">'+msg+'</div>':'')+'<p>เตาไฟแห่งลูเมนโฮลด์ให้ความอบอุ่นแก่ผู้กล้า</p><div class="row"><div class="grow">ฟื้นฟู HP/SP ทั้งหมด</div><button class="b" data-a="healme">ฟื้นฟู</button></div><div class="row"><div class="grow">บันทึกจุดเกิดที่นี่<div class="mute small">ปัจจุบัน: '+MAPS[me.save.map].th+'</div></div><button class="b" data-a="savepoint">บันทึก</button></div>')}
function smithDlg(msg){const list=[];EQ_SLOTS.forEach(s=>{if(me.eq[s])list.push([me.eq[s],'eq',s])});me.inv.forEach((it,i)=>{if(D(it).slot)list.push([it,'inv',i])});
 let h=(msg?'<div class="note">'+msg+'</div>':'<div class="mute small">ตีบวกต้องใช้แร่และ Crowns · ล้มเหลวแล้วไอเทมจะแตกสลาย ระวัง!</div>')+'<div class="sec gold">🪙 '+me.zeny+'</div>';
 for(const[it,w,k]of list){const inf=refineInfo(it);if(!inf)continue;h+='<div class="row">'+icon(itemIcon(it.id))+'<div class="grow"><b>'+esc(itemName(it))+'</b>'+(w==='eq'?' <span class="mute small">(สวมอยู่)</span>':'')+'<div class="mute small">โอกาส '+inf.rate+'% · '+ITEMS[inf.ore].n+' ×1 (มี '+countItem(inf.ore)+') · '+inf.cost+'cr</div></div><button class="b '+(inf.rate<60?'r':'')+'" data-a="refine:'+w+':'+k+'">ตีบวก</button></div>'}
 if(!list.length)h+='<div class="mute">ไม่มีอุปกรณ์</div>';dlg('🔨 '+UI.npc.th,h,true)}
function questDlg(msg){const q=QUESTS[me.q.i];let h=msg?'<div class="note">'+msg+'</div>':'';
 if(!q)h+='<p>คุณทำภารกิจครบทุกบทแล้ว ยอดเยี่ยมมาก!</p>';
 else{const done=me.q.n>=q.n,rw=[q.exp+' Base EXP',q.jexp+' Job EXP',q.gold+' cr'].concat(q.item?[ITEMS[q.item[0]].n+' ×'+q.item[1]]:[]).join(' · ');
  h+='<p>ภารกิจบทที่ '+(me.q.i+1)+'/'+QUESTS.length+': <b>'+q.txt+'</b></p><p>ความคืบหน้า <b class="'+(done?'green':'gold')+'">'+Math.min(me.q.n,q.n)+'/'+q.n+'</b></p><div class="mute small">รางวัล: '+rw+'</div>';
  if(done)h+='<div class="inl"><button class="b" data-a="qturn">รับรางวัล</button></div>'}
 dlg('📜 '+UI.npc.th,h)}
function sockDlg(idx){const c=me.inv[idx];if(!c)return;const t=socketTargets(c);let h='<p>เจาะ <b>'+ITEMS[c.id].n+'</b> ลงใน:</p>';if(!t.length)h+='<p class="mute">ไม่มีอุปกรณ์ที่เจาะได้ ('+SLOT_TH[ITEMS[c.id].cs]+' ที่มีช่องว่าง)</p>';
 for(const x of t)h+='<div class="row">'+icon(itemIcon(x.it.id))+'<div class="grow"><b>'+esc(itemName(x.it))+'</b><div class="mute small">ช่อง '+x.it.cards.length+'/'+D(x.it).slots+'</div></div><button class="b" data-a="sockdo:'+idx+':'+x.where+':'+x.key+'">เจาะ</button></div>';
 h+='<div class="mute small sec">การ์ดที่เจาะแล้วถอดไม่ได้ ถ้าอุปกรณ์แตกการ์ดจะสูญหาย</div>';dlg('💎 เจาะการ์ด',h)}

/* ---------- Click actions ---------- */
function act(a,el){const p=a.split(':');const k=p[0];
 if(k==='close')closeWin(p[1]);else if(k==='closedlg')closeDlg();
 else if(k==='win')toggleWin(p[1]);else if(k==='stat')raiseStat(p[1]);else if(k==='learn')learnSkill(p[1]);
 else if(k==='autoloot')G.autoLoot=el.checked;
 else if(k==='tab'){UI.tab[p[1]]=p[2];if(p[1]==='shop')shopDlg();else uiDirty()}
 else if(k==='use')useItem(+p[1]);else if(k==='equip')equipItem(+p[1]);else if(k==='unequip')unequip(p[1]);
 else if(k==='hotskill'||k==='hotitem'){let i=me.hot.findIndex(h=>h&&h.t===(k==='hotskill'?'skill':'item')&&h.id===p[1]);if(i<0)i=me.hot.findIndex(h=>!h);if(i<0)i=8;me.hot[i]={t:k==='hotskill'?'skill':'item',id:p[1]};toast('ใส่แถบลัดช่อง '+(i+1))}
 else if(k==='sock')sockDlg(+p[1]);
 else if(k==='sockdo'){const c=me.inv[+p[1]];const key=p[2]==='inv'?+p[3]:p[3];const t=socketTargets(c).find(x=>x.where===p[2]&&String(x.key)===String(key));if(t){socketCard(+p[1],t);toast('เจาะการ์ดสำเร็จ');closeDlg()}}
 else if(k==='buy'){const id=p[1],n=+p[2],pr=buyPrice(id)*n;if(me.zeny<pr){shopDlg('Crowns ไม่พอ');return}if(addItem(id,n)){me.zeny-=pr;beep(700,.06);shopDlg('ซื้อ '+ITEMS[id].n+' ×'+n)}else shopDlg('น้ำหนักเกิน')}
 else if(k==='sell'){const it=me.inv[+p[1]];if(!it)return;const n=Math.min(+p[2],it.q),g=sellPrice(it)*n;me.zeny+=g;removeItem(+p[1],n);beep(800,.06);shopDlg('ขายได้ '+g+' cr')}
 else if(k==='sellloot'){let g=0;for(let i=me.inv.length-1;i>=0;i--){const it=me.inv[i],d=D(it);if(d.type==='etc'&&!d.id.startsWith('ore')){g+=sellPrice(it)*it.q;me.inv.splice(i,1)}}me.zeny+=g;calc();beep(800,.1);shopDlg('ขายของดรอปได้ '+g+' cr')}
 else if(k==='dep'){const it=me.inv[+p[1]];if(!it)return;if(me.stor.length>=200){toast('คลังเต็ม');return}me.inv.splice(+p[1],1);const e=stackable(D(it))&&me.stor.find(s=>s.id===it.id);if(e)e.q+=it.q;else me.stor.push(it);calc();storDlg()}
 else if(k==='wd'){const it=me.stor[+p[1]];if(!it)return;if(!canCarry(D(it).w*it.q)){toast('น้ำหนักเกิน');return}me.stor.splice(+p[1],1);const e=stackable(D(it))&&me.inv.find(s=>s.id===it.id);if(e)e.q+=it.q;else me.inv.push(it);calc();storDlg()}
 else if(k==='job'){if(changeJob(p[1]))jobDlg('เปลี่ยนอาชีพเป็น '+JOBS[p[1]].th+' แล้ว!')}
 else if(k==='healme'){calc();me.hp=P.maxhp;me.sp=P.maxsp;clearStatus();sprFx('heal',me.x,me.y,90,.8);healDlg('ฟื้นฟูเรียบร้อย')}
 else if(k==='savepoint'){me.save={map:G.id,x:Math.floor(me.x/TS),y:Math.floor(me.y/TS)+1};saveGame();healDlg('บันทึกจุดเกิดแล้ว')}
 else if(k==='refine'){const it=p[1]==='eq'?me.eq[p[2]]:me.inv[+p[2]];if(!it)return;const r=refineItem(it);if(r.ok)sprFx('levelup',me.x,me.y-24,110,.8);beep(r.ok?900:120,.2);smithDlg(r.msg)}
 else if(k==='qturn'){const q=QUESTS[me.q.i];if(!q||me.q.n<q.n)return;me.zeny+=q.gold;if(q.item&&!addItem(q.item[0],q.item[1])){questDlg('น้ำหนักเกิน เก็บรางวัลไม่ได้');return}gainExp(q.exp,q.jexp);me.q={i:me.q.i+1,n:0};saveGame();questDlg('รับรางวัลแล้ว!')}
 else if(k==='ptset'){const v=($('ptname').value||'').trim().slice(0,16);me.pt=v;netPresenceNow();uiDirty()}
 else if(k==='ptleave'){me.pt='';netPresenceNow();uiDirty()}
 else if(k==='adm')admAct(p[1],p.slice(2));
 else if(k==='admtab'){UI.tab.adm=p[1];refreshWin('adm',true)}
 uiDirty()}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;if(el.tagName==='INPUT')return;act(el.dataset.a,el)});
document.addEventListener('change',e=>{const el=e.target;if(el.dataset&&el.dataset.a&&el.tagName==='INPUT')act(el.dataset.a,el)});

/* ---------- Admin panel ---------- */
const mapOpts=()=>Object.keys(MAPS).map(k=>'<option value="'+k+'">'+MAPS[k].th+'</option>').join('');
function rAdmin(){const t=UI.tab.adm;let h='<div class="tabs">'+[['char','ตัวละคร'],['item','ไอเทม'],['mob','มอนสเตอร์'],['world','โลก/เรท'],['net','ออนไลน์']].map(([k,n])=>'<button class="'+(t===k?'on':'')+'" data-a="admtab:'+k+'">'+n+'</button>').join('')+'</div>';
 const inp=(id,v,w)=>'<input id="adm_'+id+'" value="'+v+'" style="width:'+(w||60)+'px">';
 if(t==='char')h+='<div class="inl">Base Lv '+inp('bl',me.bl)+'<button class="b" data-a="adm:setbl">ตั้ง</button></div><div class="inl">Job Lv '+inp('jl',me.jl)+'<button class="b" data-a="adm:setjl">ตั้ง</button></div>'+
  '<div class="inl">อาชีพ <select id="adm_job">'+Object.keys(JOBS).map(j=>'<option value="'+j+'">'+JOBS[j].th+'</option>').join('')+'</select><button class="b" data-a="adm:setjob">ตั้ง</button></div>'+
  '<div class="inl">แต้มสเตตัส '+inp('stp',100)+'<button class="b" data-a="adm:addstp">เพิ่ม</button></div><div class="inl">แต้มสกิล '+inp('skp',50)+'<button class="b" data-a="adm:addskp">เพิ่ม</button></div><div class="inl">Crowns '+inp('zeny',100000,90)+'<button class="b" data-a="adm:addzeny">เพิ่ม</button></div>'+
  '<div class="inl wrap"><button class="b" data-a="adm:heal">ฟื้นเต็ม</button><button class="b" data-a="adm:allskill">เรียนสกิลสูงสุด</button><button class="b" data-a="adm:maxstat">สเตตัสสูง</button><button class="b g" data-a="adm:resetskill">รีเซ็ตสกิล</button><button class="b g" data-a="adm:resetstat">รีเซ็ตสเตตัส</button></div>'+
  '<label class="chk"><input type="checkbox" data-a="adm:god" '+(G.god?'checked':'')+'> อมตะ (God Mode)</label><label class="chk"><input type="checkbox" data-a="adm:hide" '+(me.hidden?'checked':'')+'> ล่องหน</label><div class="inl">ความเร็วเดิน ×'+inp('spd',G.spdMul,50)+'<button class="b" data-a="adm:spd">ตั้ง</button></div>';
 else if(t==='item')h+='<div class="inl">ค้นหา '+inp('q','',120)+'<button class="b" data-a="adm:search">ค้น</button></div><div class="inl"><select id="adm_item" size="8" style="width:100%">'+itemOpts('')+'</select></div><div class="inl">จำนวน '+inp('qty',1,50)+' ตีบวก +'+inp('ref',0,40)+'<button class="b" data-a="adm:give">ให้ไอเทม</button></div><div class="inl wrap"><button class="b" data-a="adm:kit">ชุดทดสอบ</button><button class="b" data-a="adm:cards">การ์ดทั้งหมด</button></div>';
 else if(t==='mob')h+='<div class="inl"><select id="adm_mob">'+Object.keys(MOBS).map(k=>'<option value="'+k+'">'+MOBS[k].n+' (Lv'+MOBS[k].lv+')</option>').join('')+'</select>×'+inp('n',5,40)+'<button class="b" data-a="adm:spawn">เสก</button></div><div class="inl wrap"><button class="b r" data-a="adm:killall">ฆ่าทั้งแมพ</button><button class="b" data-a="adm:cleardrops">ล้างของพื้น</button><button class="b" data-a="adm:respawn">รีสปอนทั้งหมด</button></div><div class="mute small">มอนสเตอร์ที่เสกจะไม่เกิดใหม่หลังตาย</div>';
 else if(t==='world')h+='<div class="inl">วาร์ปไป <select id="adm_map">'+mapOpts()+'</select><button class="b" data-a="adm:warp">ไป</button></div><div class="sec"><b>อัตรา (Rates)</b></div><div class="inl">Base EXP ×'+inp('rb',RATES.base,40)+' Job EXP ×'+inp('rj',RATES.job,40)+'</div><div class="inl">Drop ×'+inp('rd',RATES.drop,40)+' Card ×'+inp('rc',RATES.card,40)+'</div><div class="inl"><button class="b" data-a="adm:rates">ใช้อัตรา</button><button class="b g" data-a="adm:rates1">ตั้ง 1× (ค่า rAthena ดั้งเดิม)</button></div><div class="sec"><b>ประกาศ (ส่งถึงทุกคนในห้อง)</b></div><div class="inl">'+inp('ann','',230)+'<button class="b" data-a="adm:ann">ประกาศ</button></div>';
 else h+='<div class="sec">ผู้เล่นในห้อง: <b>'+(G.peers.size+1)+'</b> · เชื่อมต่อ: <b>'+(G.room?'ออนไลน์':'ออฟไลน์')+'</b></div>'+[...G.peers.values()].map(p=>'<div class="row"><div class="grow">'+esc(p.n)+' · '+JOBS[p.job].th+' Lv'+p.bl+' · '+(MAPS[p.map]?MAPS[p.map].th:'?')+'</div></div>').join('')+'<div class="inl"><button class="b r" data-a="adm:wipe">ลบเซฟ/สร้างตัวใหม่</button></div>';
 return h+'<div class="mute small sec">เมนูนี้ทำงานฝั่งไคลเอนต์ในเบราว์เซอร์ของคุณ ผลกระทบกับเพื่อนมีเฉพาะการประกาศ</div>'}
function itemOpts(q){q=q.toLowerCase();return Object.values(ITEMS).filter(d=>!q||d.n.toLowerCase().includes(q)||d.id.includes(q)).map(d=>'<option value="'+d.id+'">'+d.n+' ['+d.type+']</option>').join('')}
const admv=id=>$('adm_'+id).value;
function admAnnounce(t){t=t.trim().slice(0,140);if(!t)return;uiAnnounce(me.name,t);if(G.room)G.room.emit('ann',{uid:G.UID,n:me.name,t})}
function admAct(a,args){calc();
 if(a==='setbl'){const v=clamp(parseInt(admv('bl'))||1,1,MAXBASE);me.bl=v;me.bxp=0;me.stp+=0;let tot=48;for(let l=2;l<=v;l++)tot+=Math.floor(l/5)+3;const used=STATS.reduce((s,k)=>{let c=0;for(let x=1;x<me.st[k];x++)c+=statCost(x);return s+c},0);me.stp=Math.max(0,tot-used);calc();me.hp=P.maxhp;me.sp=P.maxsp}
 else if(a==='setjl'){const v=clamp(parseInt(admv('jl'))||1,1,JOBS[me.job].maxJ);const diff=v-me.jl;me.jl=v;me.jxp=0;if(diff>0)me.skp+=diff}
 else if(a==='setjob'){const j=admv('job');me.job=j;const chain=[];let c=j;while(c){chain.unshift(c);c=JOBS[c].from||(JOBS[c].tier===1?'initiate':null)}me.jobs=chain;me.jl=Math.min(me.jl,JOBS[j].maxJ);const w=me.eq.weapon;if(w&&!JOBS[j].w.includes(D(w).wt))unequip('weapon');calc()}
 else if(a==='addstp')me.stp+=parseInt(admv('stp'))||0;else if(a==='addskp')me.skp+=parseInt(admv('skp'))||0;else if(a==='addzeny')me.zeny+=parseInt(admv('zeny'))||0;
 else if(a==='heal'){me.hp=P.maxhp;me.sp=P.maxsp;clearStatus()}
 else if(a==='allskill'){let sp=0;for(const j of me.jobs)for(const id of JOB_SKILLS[j]||[]){sp+=SKILLS[id].max-(me.skills[id]||0);me.skills[id]=SKILLS[id].max}calc()}
 else if(a==='maxstat'){for(const k of STATS)me.st[k]=Math.max(me.st[k],60);calc();me.hp=P.maxhp;me.sp=P.maxsp}
 else if(a==='resetskill'){let n=0;for(const id in me.skills)n+=me.skills[id];me.skp+=n;me.skills={};calc()}
 else if(a==='resetstat'){let tot=48;for(let l=2;l<=me.bl;l++)tot+=Math.floor(l/5)+3;for(const k of STATS)me.st[k]=1;me.stp=tot;calc()}
 else if(a==='god')G.god=!G.god;else if(a==='hide'){setHidden(!me.hidden);if(me.hidden)me.hidden=true}
 else if(a==='spd')G.spdMul=clamp(parseFloat(admv('spd'))||1,.3,5);
 else if(a==='search'){$('adm_item').innerHTML=itemOpts(admv('q'))}
 else if(a==='give'){const id=admv('item');if(!id)return;const q=clamp(parseInt(admv('qty'))||1,1,999),r=clamp(parseInt(admv('ref'))||0,0,10);const lim=P.limit;const old=P.limit;
  const ex={ref:ITEMS[id].slot&&ITEMS[id].slot!=='acc'?r:0};if(!addItem(id,q,ex))me.inv.push(Object.assign({id,q:stackable(ITEMS[id])?q:1,ref:ex.ref,cards:[]}),calc());toast('ได้รับ '+ITEMS[id].n)}
 else if(a==='kit'){for(const[id,q]of[['draught',20],['sp_draught',10],['tonic',30],['arrow_iron',500],['arrow_fire',100],['ore_w',20],['ore_w2',20],['ore_a',20],['feather',5],['panacea',5]])me.inv.push({id,q,ref:0,cards:[]});me.zeny+=500000;calc();toast('ได้รับชุดทดสอบ')}
 else if(a==='cards'){for(const id in ITEMS)if(ITEMS[id].type==='card')me.inv.push({id,q:1,ref:0,cards:[]});calc()}
 else if(a==='spawn'){const id=admv('mob'),n=clamp(parseInt(admv('n'))||1,1,50);for(let i=0;i<n;i++){let x,y,t=0;do{const an=Math.random()*6.28,r=60+Math.random()*120;x=me.x+Math.cos(an)*r;y=me.y+Math.sin(an)*r}while(!canMove(x,y,12)&&t++<20);const m=spawnMob(id,x,y);m.temp=true;m.state='chase';m.agro=true;G.mobs.push(m)}}
 else if(a==='killall'){for(const m of G.mobs)if(m.alive){m.hp=0;m.alive=false;m.respawn=G.T+8;sprFx('puff',m.x,m.y,m.r*3,.5)}}
 else if(a==='cleardrops')G.drops=[];else if(a==='respawn'){for(const m of G.mobs)m.respawn=0}
 else if(a==='warp'){const id=admv('map'),d=MAPS[id];loadMap(id,d.start[0],d.start[1]);netPresenceNow()}
 else if(a==='rates'){RATES.base=Math.max(0,parseFloat(admv('rb'))||0);RATES.job=Math.max(0,parseFloat(admv('rj'))||0);RATES.drop=Math.max(0,parseFloat(admv('rd'))||0);RATES.card=Math.max(0,parseFloat(admv('rc'))||0);toast('ตั้งอัตราแล้ว')}
 else if(a==='rates1'){RATES.base=RATES.job=RATES.drop=RATES.card=1;refreshWin('adm',true);toast('ตั้งอัตรา 1×')}
 else if(a==='ann')admAnnounce(admv('ann'));
 else if(a==='wipe'){if(confirm&&false){}try{localStorage.removeItem(SAVE_KEY)}catch(e){}location.reload()}
 for(let i=G.mobs.length-1;i>=0;i--)if(G.mobs[i].temp&&!G.mobs[i].alive)G.mobs.splice(i,1);
 me.hp=Math.min(me.hp,P.maxhp);me.sp=Math.min(me.sp,P.maxsp);calc();uiDirty()}

/* ---------- HUD ---------- */
function buildHot(){const el=$('hot');el.innerHTML='';for(let i=0;i<9;i++){const d=document.createElement('div');d.className='slot';d.dataset.i=i;d.innerHTML='<span class="k">'+(i+1)+'</span><img class="ic" alt=""><span class="n"></span><div class="cdm"></div>';
  d.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.button===2){me.hot[i]=null;return}useHot(i)});d.addEventListener('contextmenu',e=>e.preventDefault());el.appendChild(d)}}
function updHud(){
 const J=JOBS[me.job];$('pn').textContent=me.name;$('pj').textContent=J.th+'  ·  Lv '+me.bl+' / '+me.jl;
 $('hpf').style.height=clamp(me.hp/P.maxhp*100,0,100)+'%';$('spf').style.height=clamp(me.sp/P.maxsp*100,0,100)+'%';$('hpt').textContent=Math.ceil(me.hp)+'/'+P.maxhp;$('spt').textContent=Math.floor(me.sp)+'/'+P.maxsp;
 $('xb').style.width=(me.bxp/baseNeed(me.bl)*100)+'%';$('xj').style.width=(me.jxp/jobNeed(me.jl)*100)+'%';$('xt').textContent='Base '+(me.bxp/baseNeed(me.bl)*100).toFixed(1)+'%  ·  Job '+(me.jxp/jobNeed(me.jl)*100).toFixed(1)+'%';
 $('coords').textContent=Math.floor(me.x/TS)+', '+Math.floor(me.y/TS);$('online').textContent='ออนไลน์ '+(G.peers.size+1)+(G.room?'':' (เดี่ยว)');
 $('stpb').style.display=me.stp>0?'':'none';$('skpb').style.display=me.skp>0?'':'none';
 const sl=$('hot').children;for(let i=0;i<9;i++){const h=me.hot[i],el=sl[i],im=el.querySelector('img'),n=el.querySelector('.n'),cd=el.querySelector('.cdm');
  if(!h){im.style.display='none';n.textContent='';cd.style.height=0;el.classList.remove('dim');continue}
  im.style.display='';if(h.t==='skill'){const s=SKILLS[h.id];im.src=skillIcon(h.id);const rem=(me.cd[h.id]||0)-G.T;cd.style.height=rem>0?Math.min(100,rem/(Math.max(s.cd,300)/1000)*100)+'%':'0';n.textContent=me.skills[h.id]?'':'—';el.classList.toggle('dim',!me.skills[h.id]||me.sp<s.sp(me.skills[h.id]||1))}
  else{im.src=itemIcon(h.id);n.textContent=countItem(h.id);cd.style.height=0;el.classList.toggle('dim',!countItem(h.id))}}
 let b='';for(const k in me.buffs){const x=me.buffs[k];if(x.until>G.T&&BUFFS[k]&&k!=='sys')b+='<span class="bf" title="'+BUFFS[k].n+'"><img class="ic" src="'+buffIcon(k)+'"><em>'+Math.ceil(x.until-G.T)+'</em></span>'}
 for(const k in me.status)if(me.status[k]>G.T)b+='<span class="bf st" style="border-color:'+STATUS_COL[k]+'"><em>'+STATUS_TH[k]+' '+Math.ceil(me.status[k]-G.T)+'</em></span>';
 if($('buffs').dataset.h!==b){$('buffs').innerHTML=b;$('buffs').dataset.h=b}}
function uiTick(dt){
 if(UI.toastT>0){UI.toastT-=dt;if(UI.toastT<=0)$('toast').classList.remove('on')}
 if(UI.bannerT>0){UI.bannerT-=dt;if(UI.bannerT<=0)$('banner').classList.remove('on')}
 UI.lastHud+=dt;if(UI.lastHud>.08){UI.lastHud=0;updHud()}
 UI.lastWin+=dt;if(UI.dirty||UI.lastWin>.5){UI.lastWin=0;UI.dirty=false;for(const id in UI.wins)refreshWin(id)}}
const mmc=$('mm').getContext('2d');
function uiRenderMini(){const k=150/(G.W*TS);mmc.drawImage(G.baked.mini,0,0);
 mmc.fillStyle='#ff5a5a';for(const m of G.mobs)if(m.alive&&dist(m,me)<900)mmc.fillRect(m.x*k-1,m.y*k-1,m.def.boss?5:2,m.def.boss?5:2);
 mmc.fillStyle='#ffd24a';for(const n of NPCS)if(n.map===G.id)mmc.fillRect((n.x*TS+16)*k-2,(n.y*TS+16)*k-2,4,4);
 mmc.fillStyle='#bfe4ff';for(const w of G.def.warps)mmc.fillRect((w.x*TS+16)*k-3,(w.y*TS+16)*k-3,6,6);
 mmc.fillStyle='#5ac8fa';for(const p of G.peers.values())if(p.map===G.id)mmc.fillRect(p.dx*k-2,p.dy*k-2,4,4);
 mmc.fillStyle='#fff';mmc.beginPath();mmc.arc(me.x*k,me.y*k,3,0,7);mmc.fill();mmc.strokeStyle='rgba(255,255,255,.45)';mmc.strokeRect(G.cam.x*k,G.cam.y*k,vw*k,vh*k)}

/* ---------- Character creation / start ---------- */
const CC={hs:0,hc:HAIRC[0]};
function drawPreview(){const c=$('pv'),g=c.getContext('2d');g.imageSmoothingEnabled=true;g.clearRect(0,0,c.width,c.height);const sh=charSheet(lookSpec({job:'initiate',wt:'dagger',hs:CC.hs,hc:CC.hc}));g.drawImage(sh,((Date.now()/320)|0)%4*164,0,164,164,0,0,c.width,c.height)}
function buildStart(){const sv=loadSave();
 $('hsb').innerHTML=[0,1,2,3].map(i=>'<button class="chip '+(CC.hs===i?'on':'')+'" data-i="'+i+'">ทรง '+(i+1)+'</button>').join('');
 $('hcb').innerHTML=HAIRC.map(c=>'<button class="sw '+(CC.hc===c?'on':'')+'" data-c="'+c+'" style="background:'+c+'"></button>').join('');
 $('hsb').onclick=e=>{const b=e.target.closest('[data-i]');if(b){CC.hs=+b.dataset.i;buildStart()}};$('hcb').onclick=e=>{const b=e.target.closest('[data-c]');if(b){CC.hc=b.dataset.c;buildStart()}};
 if(sv){$('cont').style.display='';$('cont').textContent='เล่นต่อ: '+sv.name+' · '+JOBS[sv.job].th+' Lv '+sv.bl+'/'+sv.jl;$('cont').onclick=()=>begin(sv)}else $('cont').style.display='none';
 $('go').onclick=()=>begin(null)}
setInterval(()=>{if($('start').classList.contains('on'))drawPreview()},160);
function begin(sv){
 let name=($('nm').value.trim()||'ผู้กล้า'+ri(100,999)).slice(0,14);
 if(sv){me=Object.assign(newPlayer(sv.name,sv.look),sv);me.target=null;me.dest=null;me.cast=null;me.buffs={};me.status={};me.alive=true;me.cd={};me.sit=false;me.hidden=false;me.sh=0;if(!me.jobs||!me.jobs.length)me.jobs=['initiate',me.job];if(!me.look)me.look={hs:0,hc:HAIRC[0]}}
 else{me=newPlayer(name,{hs:CC.hs,hc:CC.hc});me.hot[0]={t:'item',id:'herb_red'}}
 G.started=true;G.T=0;calc();
 const mp=MAPS[me.map]?me.map:'town';let tx=Math.floor((sv?me.x:0)/TS),ty=Math.floor((sv?me.y:0)/TS);
 if(!sv||!MAPS[mp]){tx=MAPS[mp].start[0];ty=MAPS[mp].start[1]}
 loadMap(mp,tx,ty,true);if(sv&&solid(Math.floor(me.x/TS),Math.floor(me.y/TS))){loadMap(mp,MAPS[mp].start[0],MAPS[mp].start[1],true)}
 calc();me.hp=sv&&sv.hp>1?Math.min(sv.hp,P.maxhp):P.maxhp;me.sp=sv&&sv.sp>=0?Math.min(sv.sp,P.maxsp):P.maxsp;
 $('start').classList.remove('on');buildHot();uiMapChanged();$('gmbtn').style.display='none';
 uiChat('ยินดีต้อนรับสู่ Runeforge Online! คุยกับ NPC ในเมือง (คลิกที่ตัว) · พิมพ์ /help ดูคำสั่ง','#ffd24a');uiChat('เริ่มด้วยการรับเควสต์จาก Clerk Lyra (ด้านล่าง) และเลือกอาชีพกับ Master Veyra (ด้านบน) เมื่อ Job Lv 10','#b8a8d8');
 connectRoom();let last=performance.now();
 const loop=ts=>{const dt=Math.min(.05,(ts-last)/1000);last=ts;try{update(dt);render()}catch(e){console.error(e)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
buildStart();
