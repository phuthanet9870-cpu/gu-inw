/* ===== UI v2: character window, inventory grid, detail stats, skills grid, HUD portrait ===== */
(function(){
const PG=30;UI.sel={};UI.pg={inv:0};UI.stTab='basic';
const TYI={all:'▦',use:'⚗',equip:'⚔',etc:'✧'};
const tyOf=it=>{const d=D(it);return d.type==='use'||d.type==='ammo'?'use':d.slot?'equip':'etc'};
let _pc={k:'',u:''};
window.portraitURL=function(){try{const spec=meSpec(),k=JSON.stringify(spec);if(_pc.k===k)return _pc.u;const sh=charSheet(spec),c=document.createElement('canvas');c.width=c.height=164;c.getContext('2d').drawImage(sh,0,0,164,164,0,0,164,164);_pc={k,u:c.toDataURL()};return _pc.u}catch(e){return _pc.u}};
const wbar=(p,c,t)=>'<div class="wbar"><i style="width:'+clamp(p,0,100)+'%;background:'+c+'"></i><span>'+t+'</span></div>';
/* ---- inventory ---- */
function invList(){const t=UI.tab.inv,out=[];me.inv.forEach((it,i)=>{const ty=tyOf(it),d=D(it);if(t!=='all'&&t!==ty&&!(t==='etc'&&d.type==='card'))return;out.push(i)});return out}
window.rInv=function(){const t=UI.tab.inv;let h='<div class="tabs">'+[['all','ทั้งหมด'],['use','ใช้'],['equip','อุปกรณ์'],['etc','อื่นๆ']].map(([k,n])=>'<button class="'+(t===k?'on':'')+'" data-a="i2:tab:'+k+'"><span class="ti">'+TYI[k]+'</span>'+n+'</button>').join('')+'</div>';
 const list=invList(),pages=Math.max(1,Math.ceil(list.length/PG));if(UI.pg.inv>=pages)UI.pg.inv=pages-1;const pg=UI.pg.inv;
 const sel=UI.sel.inv;let selI=-1;if(sel&&me.inv[sel.i]&&me.inv[sel.i].id===sel.id)selI=sel.i;else UI.sel.inv=null;
 const hot=new Set(me.hot.filter(x=>x&&x.t==='item').map(x=>x.id));
 h+='<div class="ig">';for(let k=0;k<PG;k++){const i=list[pg*PG+k];if(i===undefined){h+='<div class="cell empty"></div>';continue}
  const it=me.inv[i],d=D(it),ck=(d.type==='use'&&hot.has(d.id))||(d.slot&&canEquip(d)&&me.eq[d.slot==='acc'?'acc1':d.slot]&&me.eq[d.slot==='acc'?'acc1':d.slot].id===d.id);
  h+='<div class="cell '+(d.type==='card'?'card ':'')+(i===selI?'sel':'')+'" data-a="i2:sel:'+i+'" title="'+esc(itemName(it))+' — '+esc(itemDesc(it))+'">'+icon(itemIcon(d.id))+(ck?'<span class="ck">✓</span>':'')+(it.q>1?'<span class="q">'+it.q+'</span>':'')+'</div>'}
 h+='</div><div class="pager">'+Array.from({length:pages},(_,k)=>'<i class="'+(k===pg?'on':'')+'" data-a="i2:pg:'+k+'"></i>').join('')+'</div>';
 h+=wbar(P.wpct,P.wpct>=90?'#d9453d':P.wpct>=50?'#e0b84a':'#58d86a','น้ำหนัก '+Math.floor(P.weight)+' / '+P.limit);
 h+='<div class="detail">';
 if(selI>=0){const it=me.inv[selI],d=D(it);let b='';
  if(d.type==='use')b='<button class="gbtn" data-a="use:'+selI+'">ใช้</button><button class="gbtn" data-a="hotitem:'+d.id+'">▣ แถบลัด</button>';
  else if(d.type==='card')b='<button class="gbtn" data-a="sock:'+selI+'">เจาะการ์ด</button>';
  else if(d.slot)b='<button class="gbtn" data-a="equip:'+selI+'">สวมใส่</button>';
  const armed=UI.trash===selI;
  h+='<div class="dn">'+esc(itemName(it))+(it.q>1?' ×'+it.q:'')+'</div><div class="dd">'+itemDesc(it)+'</div><div class="da">'+b+'<button class="gbtn red" data-a="i2:trash:'+selI+'">'+(armed?'ยืนยันทิ้ง?':'🗑 ทิ้ง')+'</button></div>'}
 else h+='<div class="dd" style="margin:0">เลือกไอเทมเพื่อดูรายละเอียด</div>';
 h+='</div><div class="foot"><button class="gbtn" data-a="i2:sort">⇅ เรียง</button><span class="sp"></span><div class="gpill"><i></i>'+me.zeny.toLocaleString()+'</div></div>';return h};
SYS.act.i2=(p)=>{const k=p[1];
 if(k==='tab'){UI.tab.inv=p[2];UI.pg.inv=0;UI.sel.inv=null}
 else if(k==='pg')UI.pg.inv=+p[2];
 else if(k==='sel'){const i=+p[2];UI.sel.inv=me.inv[i]?{i,id:me.inv[i].id}:null;UI.trash=-1}
 else if(k==='sort'){const o={use:0,ammo:1,card:3};me.inv.sort((a,b)=>{const da=D(a),db=D(b),x=(da.slot?2:o[da.type]??4),y=(db.slot?2:o[db.type]??4);return x-y||da.n.localeCompare(db.n)});UI.sel.inv=null;toast('เรียงไอเทมแล้ว')}
 else if(k==='trash'){const i=+p[2];if(UI.trash===i){const it=me.inv[i];if(it){uiChat('ทิ้ง '+itemName(it)+(it.q>1?' ×'+it.q:''),'#c8d0dc');me.inv.splice(i,1);calc()}UI.trash=-1;UI.sel.inv=null}else UI.trash=i}
 refreshWin('inv',true)};
/* ---- character window (equipment around portrait) ---- */
const GL={head:'♛',weapon:'⚔',shield:'⛨',armor:'♜',garment:'❖',shoes:'▟',acc1:'◈',acc2:'◈'};
const LBL={head:'หมวก',weapon:'อาวุธ',shield:'โล่',armor:'เกราะ',garment:'ผ้าคลุม',shoes:'รองเท้า',acc1:'เครื่องประดับ',acc2:'เครื่องประดับ'};
const eslot=s=>{const it=me.eq[s];return'<div class="es '+(it?'has':'')+'" '+(it?'data-a="unequip:'+s+'" title="'+esc(itemName(it))+' — คลิกเพื่อถอด"':'')+'>'+(it?icon(itemIcon(it.id)):'<span class="gl">'+GL[s]+'</span>')+'<em>'+LBL[s]+'</em></div>'};
window.rEquip=function(){const J=JOBS[me.job];
 let h='<div class="cw"><div class="col">'+['head','armor','garment','shoes'].map(eslot).join('')+'</div><div class="sil"><img src="'+portraitURL()+'" alt=""></div><div class="col">'+['weapon','shield','acc1','acc2'].map(eslot).join('')+'</div></div>';
 h+='<div class="ribbon"><div class="rn">'+esc(me.name)+(me.title?' · '+esc(me.title):'')+'</div><div class="rj">'+J.th+' ('+J.n+') · Base Lv '+me.bl+' · Job Lv '+me.jl+'</div></div>';
 h+=wbar(me.bxp/baseNeed(me.bl)*100,'linear-gradient(90deg,#b58a1e,#ffd24a)','Base EXP '+me.bxp+' / '+baseNeed(me.bl))+wbar(me.jxp/jobNeed(me.jl)*100,'linear-gradient(90deg,#2f6fc0,#6fc0ff)','Job EXP '+me.jxp+' / '+jobNeed(me.jl));
 h+='<div class="binfo"><div><span>HP</span><b>'+Math.floor(me.hp)+'/'+P.maxhp+'</b></div><div><span>SP</span><b>'+Math.floor(me.sp)+'/'+P.maxsp+'</b></div><div><span>ATK</span><b>'+P.statAtk+'+'+Math.round(P.wAtk+P.B.atk)+'</b></div><div><span>DEF</span><b>'+P.def+'+'+P.softdef+'</b></div></div>';
 h+='<div class="foot"><span class="mute small">แต้มสเตตัส <b class="gold">'+me.stp+'</b> · สกิล <b class="gold">'+me.skp+'</b></span><span class="sp"></span><button class="gbtn" data-a="win:stat">รายละเอียด</button></div>';return h};
WDEF.equip.t='ตัวละคร';WDEF.equip.w=330;WDEF.equip.x=30;
/* ---- detail stats window ---- */
window.rStatus=function(){const S=P.S;const T=UI.stTab;
 let h='<div class="tabs">'+[['basic','พื้นฐาน'],['combat','การต่อสู้'],['extra','อื่นๆ']].map(([k,n])=>'<button class="'+(T===k?'on':'')+'" data-a="i2:st:'+k+'">'+n+'</button>').join('')+'</div>';
 const dr=(l,v)=>'<div class="dr"><span class="l">'+l+'</span><span class="d"></span><span class="v">'+v+'</span></div>';
 if(T==='basic'){h+='<div class="shead">แต้มคงเหลือ: <b class="gold">'+me.stp+'</b></div>';
  for(const k of STATS){const c=statCost(me.st[k]),bn=S[k]-me.st[k];h+='<div class="dr"><span class="l">'+k.toUpperCase()+'</span><span class="d"></span><span class="v">'+me.st[k]+(bn?' <em>+'+bn+'</em>':'')+'</span><button class="pl" '+(me.stp>=c?'':'disabled')+' data-a="stat:'+k+'" title="ใช้ '+c+' แต้ม">+</button></div>'}
  h+='<div class="shead">ข้อมูล</div>'+dr('Base Lv',me.bl)+dr('Job Lv',me.jl+'/'+JOBS[me.job].maxJ)+dr('HP',Math.floor(me.hp)+'/'+P.maxhp)+dr('SP',Math.floor(me.sp)+'/'+P.maxsp)+dr('Crowns',me.zeny.toLocaleString())}
 else if(T==='combat'){h+='<div class="shead">โจมตี</div>'+dr('ATK',P.statAtk+'+'+Math.round(P.wAtk+P.B.atk))+dr('MATK',Math.floor(P.matkMin*(1+P.B.matkp/100))+'~'+Math.floor(P.matkMax*(1+P.B.matkp/100))+(P.wMatk?'+'+P.wMatk:''))+dr('HIT',P.hit)+dr('CRIT',P.crit)+dr('ASPD',P.aspd)
  +'<div class="shead">ป้องกัน</div>'+dr('DEF',P.def+'+'+P.softdef)+dr('MDEF',P.mdef+'+'+P.softmdef)+dr('FLEE',P.flee)}
 else{h+='<div class="shead">สถานะ</div>'+dr('น้ำหนัก',Math.floor(P.weight)+'/'+P.limit+' ('+Math.floor(P.wpct)+'%)')+dr('ความเร็ว',Math.round(P.spd))+(me.pt?dr('ปาร์ตี้',esc(me.pt)):'')+(me.guild?dr('กิลด์',esc(me.guild.name||'')):'')+(me.title?dr('ฉายา',esc(me.title)):'')
  +'<label class="chk" style="margin-top:8px"><input type="checkbox" data-a="autoloot" '+(G.autoLoot?'checked':'')+'> เก็บของอัตโนมัติ (เมื่อเดินผ่าน)</label>'}
 return h};
WDEF.stat.t='รายละเอียดสถานะ';WDEF.stat.w=290;WDEF.stat.x=380;
const _i2=SYS.act.i2;SYS.act.i2=(p,el)=>{if(p[1]==='st'){UI.stTab=p[2];refreshWin('stat',true);return}return _i2(p,el)};
/* ---- skills grid ---- */
window.rSkills=function(){let h='<div class="shead">แต้มสกิลคงเหลือ <b class="gold">'+me.skp+'</b> <span class="mute small">· ▣ ใส่แถบลัด</span></div>';
 for(const job of me.jobs){h+='<div class="jh">'+icon(jobIcon(job))+JOBS[job].th+'</div><div class="sg">';
  for(const id of JOB_SKILLS[job]||[]){const s=SKILLS[id],lv=me.skills[id]||0;const reqs=s.req.map(([r,l])=>SKILLS[r].n+' Lv'+l).join(', ');
   let pips='';for(let i=0;i<s.max;i++)pips+='<i class="'+(i<lv?'on':'')+'"></i>';
   h+='<div class="sc '+(lv?'':'lock')+'" title="'+esc(s.d)+'">'+icon(skillIcon(id))+'<div class="grow"><b>'+s.n+'</b> <span class="gold small">'+lv+'/'+s.max+'</span><div class="pips">'+pips+'</div><div class="sd">'+esc(s.d)+(s.t!=='passive'&&lv?' · SP '+s.sp(lv):'')+(reqs&&!lv?' · ต้อง '+reqs:'')+'</div></div><div class="acts"><button '+(canLearn(id)?'':'disabled')+' data-a="learn:'+id+'">+</button>'+(s.t!=='passive'&&lv?'<button data-a="hotskill:'+id+'">▣</button>':'')+'</div></div>'}
  h+='</div>'}
 return h};
WDEF.skill.w=420;WDEF.skill.t='สกิล';WDEF.inv.w=360;WDEF.inv.t='ช่องเก็บของ';
WDEF.inv.r=rInv;WDEF.stat.r=rStatus;WDEF.equip.r=rEquip;WDEF.skill.r=rSkills;
for(const k of['stat','inv','equip','skill'])if(UI.wins[k])UI.wins[k].last='';
/* ---- HUD: portrait on plate, AUTO button state ---- */
setInterval(()=>{try{if(!me)return;document.getElementById('plate').style.setProperty('--pimg','url('+portraitURL()+')');const b=document.getElementById('autobtn');if(b)b.classList.toggle('on',!!(window.AUTO&&AUTO.on))}catch(e){}},1500);
})();
