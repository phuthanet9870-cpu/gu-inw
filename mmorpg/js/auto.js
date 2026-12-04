/* ===== AUTO system: auto-hunt / skills / potions / buffs / loot / return & restock ===== */
const AUTO={cfg:null,on:false,t:0,potCd:0,st:{kills:0,exp0:0,zeny0:0,t0:0,trips:0,msg:'ปิดอยู่'},home:null,phase:'hunt',walk:0};
const AUTO_DEF={range:260,hpPct:55,spPct:25,spMin:15,useSkills:true,buffs:true,loot:true,lootRange:200,retPot:3,retWeight:85,restock:true,sellEtc:true,potN:30,resume:true,hunt:true,skillSlots:[1,1,1,1,1,1,1,1,1]};
function autoLoad(){let c={};try{c=JSON.parse(localStorage.getItem('rf_auto')||'{}')}catch(e){}AUTO.cfg=Object.assign({},AUTO_DEF,c);AUTO.cfg.skillSlots=(c.skillSlots||AUTO_DEF.skillSlots).slice(0,9)}
function autoSave(){try{localStorage.setItem('rf_auto',JSON.stringify(AUTO.cfg))}catch(e){}}
const AUTO_HP=['draught','tonic','herb_red'],AUTO_SP=['sp_draught','sp_tonic'];
function autoPotCount(){return AUTO_HP.reduce((a,i)=>a+(ITEMS[i]?countItem(i):0),0)}
function autoToggle(v){if(v===undefined)v=!AUTO.on;if(v&&!me)return;AUTO.on=v;AUTO.phase='hunt';if(v){AUTO.home={map:G.id,x:me.x,y:me.y};AUTO.st.t0=G.T;AUTO.st.kills=0;AUTO.st.exp0=me.bxp;AUTO.st.zeny0=me.zeny;AUTO.st.msg='กำลังล่า';toast('AUTO เปิด');if(G.def.safe)AUTO.st.msg='อยู่ในเมือง — รอเข้าพื้นที่ล่า'}else{me.target=null;me.dest=null;toast('AUTO ปิด')}uiDirty()}
function autoNote(s){AUTO.st.msg=s}
function autoPotion(){const c=AUTO.cfg;if(AUTO.potCd>G.T)return;
 if(me.hp<P.maxhp*c.hpPct/100){let id=AUTO_HP.find(i=>ITEMS[i]&&countItem(i)>0&&(i!=='draught'||me.hp<P.maxhp*.4));if(!id)id=AUTO_HP.find(i=>countItem(i)>0);if(id){useItemId(id);AUTO.potCd=G.T+.9;return}}
 if(me.sp<P.maxsp*c.spPct/100){const id=AUTO_SP.find(i=>ITEMS[i]&&countItem(i)>0);if(id){useItemId(id);AUTO.potCd=G.T+.9}}}
function autoBuffs(){if(!AUTO.cfg.buffs||me.cast)return false;
 for(let i=0;i<9;i++){const h=me.hot[i];if(!h||h.t!=='skill'||!AUTO.cfg.skillSlots[i])continue;const s=SKILLS[h.id];if(!s||s.t!=='buff'||!me.skills[h.id])continue;if(h.id==='hide'||h.id==='cloakb')continue;
  const b=me.buffs[s.buff];if(b&&b.until>G.T+3)continue;if((me.cd[h.id]||0)>G.T||me.sp<s.sp(me.skills[h.id]))continue;useSkill(h.id);return true}return false}
function autoAttackSkills(){if(!AUTO.cfg.useSkills||me.cast)return;const t=me.target;if(!t||!t.alive)return;
 for(let i=0;i<9;i++){const h=me.hot[i];if(!h||h.t!=='skill'||!AUTO.cfg.skillSlots[i])continue;const s=SKILLS[h.id],lv=me.skills[h.id]|0;if(!s||!lv||(s.t!=='phys'&&s.t!=='magic'))continue;
  if((me.cd[h.id]||0)>G.T)continue;if(me.sp<s.sp(lv)||me.sp-s.sp(lv)<AUTO.cfg.spMin)continue;
  if(s.tgt==='enemy'&&dist(t,me)>(s.rng||60)+t.r+4)continue;
  if(s.tgt==='ground'||s.tgt==='self'){const near=G.mobs.some(m=>m.alive&&dist(m,me)<(s.aoe||80)+m.r);if(!near)continue}
  if(s.ranged&&(P.wt!=='bow'||!currentAmmo()))continue;
  if(s.tgt==='ground'){/* aim at target */const gx=G.mx,gy=G.my;G.mx=t.x-G.cam.x;G.my=t.y-G.cam.y;useSkill(h.id);G.mx=gx;G.my=gy}else useSkill(h.id);return}}
function autoLootStep(){const c=AUTO.cfg;if(!c.loot)return false;if(me.target&&me.target.alive)return false;let b=null,bd=c.lootRange;
 for(const d of G.drops){const dd=Math.hypot(d.x-me.x,d.y-me.y);if(dd<bd&&(d.id==='__zeny'||canCarry(ITEMS[d.id].w*d.q))){b=d;bd=dd}}
 if(b){me.dropGoal=b;me.dest={x:b.x,y:b.y};autoNote('เก็บของ');return true}return false}
function autoHunt(){const c=AUTO.cfg;if(!c.hunt){autoNote('ป้องกันตัว');return}
 let t=me.target;if(!t||!t.alive||dist(t,me)>c.range+120){t=null;let bd=c.range;for(const m of G.mobs){if(!m.alive)continue;const d=dist(m,me);if(d<bd){bd=d;t=m}}me.target=t}
 if(t){me.dest=null;autoNote('สู้กับ '+(t.name||t.id||'มอนสเตอร์'))}
 else if(AUTO.home&&G.id===AUTO.home.map){const d=Math.hypot(AUTO.home.x-me.x,AUTO.home.y-me.y);if(d>c.range*.8){me.dest={x:AUTO.home.x,y:AUTO.home.y};autoNote('กลับจุดล่า')}
  else{if(AUTO.walk<G.T){AUTO.walk=G.T+2.5;const a=Math.random()*6.28,r=60+Math.random()*c.range*.6;me.dest={x:AUTO.home.x+Math.cos(a)*r,y:AUTO.home.y+Math.sin(a)*r};}autoNote('มองหาเป้าหมาย')}}}
function autoNeedReturn(){const c=AUTO.cfg;if(!c.restock)return false;return(ITEMS.feather&&countItem('feather')>0)&&(autoPotCount()<c.retPot||P.wpct>=c.retWeight)}
function autoTown(){const c=AUTO.cfg;/* sell loot, buy potions, return */
 if(c.sellEtc){let g=0;for(let i=me.inv.length-1;i>=0;i--){const it=me.inv[i],d=D(it);if(d.type==='etc'){g+=sellPrice(it)*it.q;me.inv.splice(i,1)}}if(g){me.zeny+=g;uiChat('AUTO ขายของเก็บ +'+g+' cr','#ffd24a');calc()}}
 for(const id of ['tonic','herb_red']){while(ITEMS[id]&&autoPotCount()<c.potN&&me.zeny>=buyPrice(id)+100&&canCarry(ITEMS[id].w)){me.zeny-=buyPrice(id);addItem(id,1)}if(autoPotCount()>=c.potN)break}
 if(ITEMS.feather&&countItem('feather')<2&&me.zeny>=buyPrice('feather')+50)for(let k=countItem('feather');k<3&&me.zeny>=buyPrice('feather');k++){me.zeny-=buyPrice('feather');addItem('feather',1)}
 AUTO.st.trips++;calc();uiDirty()}
function autoGoHome(){if(!AUTO.home)return;const h=AUTO.home;if(G.id!==h.map){try{loadMap(h.map,Math.floor(h.x/TS),Math.floor(h.y/TS),true)}catch(e){console.warn(e)}}AUTO.phase='hunt';autoNote('กลับสู่จุดล่า')}
function autoUpdate(dt){if(!AUTO.on||!me||!me.alive){if(AUTO.on&&me&&!me.alive)AUTO.phase=AUTO.cfg.resume?'resume':'stop';return}
 AUTO.t-=dt;if(AUTO.t>0)return;AUTO.t=.15;
 if(hasStatus('stun')||hasStatus('freeze')||hasStatus('sleep'))return;
 if(AUTO.phase==='resume'){if(G.def.safe){if(AUTO.cfg.resume){AUTO.phase='town';AUTO.t=2;autoNote('ฟื้นคืนชีพ — เตรียมของ')}else{autoToggle(false)}}return}
 if(G.def.safe){ // in town
  if(AUTO.phase!=='town'){AUTO.phase='town';AUTO.t=1.5;autoNote('อยู่ในเมือง');return}
  autoTown();if(AUTO.home&&AUTO.home.map!==G.id&&!MAPS[AUTO.home.map].safe){AUTO.t=1;autoGoHome()}else{autoToggle(false)}return}
 AUTO.phase='hunt';
 autoPotion();
 if(autoNeedReturn()){autoNote('ของใกล้หมด/น้ำหนักเต็ม — กลับเมือง');useItemId('feather');AUTO.t=1;return}
 if(autoBuffs())return;
 if(autoLootStep())return;
 autoHunt();autoAttackSkills()}
function autoLive(){const w=UI.wins.auto;if(!w||!w.open)return;const t=w.body.querySelector('.agrid'),s=w.body.querySelector('.astat');if(!t)return;const st=AUTO.st,el=Math.max(1,G.T-st.t0),gx=me.bxp-st.exp0;
 t.innerHTML='<div><em>ฆ่า</em><b>'+st.kills+'</b></div><div><em>EXP/ชม.</em><b>'+(AUTO.on?Math.floor(Math.max(0,gx)/el*3600):0)+'</b></div><div><em>ยา</em><b>'+autoPotCount()+'</b></div><div><em>กลับเมือง</em><b>'+st.trips+'</b></div>';if(s)s.innerHTML=(AUTO.on?'<i class="pulse"></i>':'')+st.msg;
 const p=w.body.querySelector('.apow'),b=w.body.querySelector('.abig');if(p&&b){p.classList.toggle('on',AUTO.on);b.textContent=AUTO.on?'■ หยุด AUTO':'▶ เริ่ม AUTO'}}
setInterval(()=>{try{if(me)autoLive()}catch(e){}},700);
function autoKill(){if(AUTO.on)AUTO.st.kills++}
/* ---- window ---- */
function rAuto(){const c=AUTO.cfg,st=AUTO.st,el=Math.max(1,G.T-st.t0),gx=me.bxp-st.exp0;
 const row=(l,k,min,max,step,u)=>'<div class="arow"><span>'+l+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+c[k]+'" data-a="au_r:'+k+'"><b>'+c[k]+(u||'')+'</b></div>';
 const chk=(l,k)=>'<label class="chk"><input type="checkbox" data-a="au_c:'+k+'" '+(c[k]?'checked':'')+'> '+l+'</label>';
 let h='<div class="apow '+(AUTO.on?'on':'')+'"><button class="abig" data-a="au_t">'+(AUTO.on?'■ หยุด AUTO':'▶ เริ่ม AUTO')+'</button><div class="astat">'+(AUTO.on?'<i class="pulse"></i>':'')+st.msg+'</div></div>';
 h+='<div class="agrid"><div><em>ฆ่า</em><b>'+st.kills+'</b></div><div><em>EXP/ชม.</em><b>'+(AUTO.on?Math.floor(Math.max(0,gx)/el*3600):0)+'</b></div><div><em>ยา</em><b>'+autoPotCount()+'</b></div><div><em>กลับเมือง</em><b>'+st.trips+'</b></div></div>';
 h+='<div class="asec">ล่า</div>'+chk('ล่ามอนสเตอร์อัตโนมัติ','hunt')+row('ระยะค้นหา','range',100,500,20,'px')+chk('ใช้สกิลในแถบลัด (เลือกช่องด้านล่าง)','useSkills')+row('เก็บ SP ไว้','spMin',0,60,5);
 h+='<div class="aslots">'+c.skillSlots.map((v,i)=>{const hh=me.hot[i];const lab=hh?(hh.t==='skill'?(SKILLS[hh.id]?SKILLS[hh.id].n:'?'):ITEMS[hh.id]?ITEMS[hh.id].n:'?'):'—';return'<button class="aslot '+(v&&hh?'on':'')+'" data-a="au_s:'+i+'" title="'+lab+'"><i>'+(i+1)+'</i><span>'+lab.slice(0,7)+'</span></button>'}).join('')+'</div>';
 h+='<div class="asec">ฟื้นฟู / บัฟ</div>'+row('ใช้ยา HP เมื่อต่ำกว่า','hpPct',10,90,5,'%')+row('ใช้ยา SP เมื่อต่ำกว่า','spPct',0,80,5,'%')+chk('ต่อบัฟอัตโนมัติ (สกิลบัฟในแถบลัด)','buffs');
 h+='<div class="asec">เก็บของ & กลับเมือง</div>'+chk('เก็บของที่ดรอปอัตโนมัติ','loot')+row('ระยะเก็บของ','lootRange',60,400,20,'px')+chk('กลับเมืองด้วย Homing Feather เมื่อของหมด','restock')+row('กลับเมื่อยาน้อยกว่า','retPot',0,20,1)+row('กลับเมื่อน้ำหนักเกิน','retWeight',50,90,5,'%')+chk('ขายของเก็บ (etc) ในเมือง','sellEtc')+row('ซื้อยาให้ครบ','potN',5,99,1)+chk('ออกล่าต่อหลังตาย/กลับเมือง','resume');
 h+='<div class="anote">กด <b>T</b> เปิด/ปิด AUTO · เดินเองหรือกด WASD จะไม่หยุด AUTO (กด T เพื่อหยุด) · ต้องมี Homing Feather และเงินพอสำหรับการกลับเมือง</div>';return h}
Object.assign(WDEF,{auto:{t:'AUTO ล่าอัตโนมัติ',w:340,r:rAuto,x:120,y:70,static:true}});
SYS.act.au_t=()=>{autoToggle();refreshWin('auto',true)};
SYS.act.au_c=(p,el)=>{AUTO.cfg[p[1]]=!!el.checked;autoSave()};
SYS.act.au_r=(p,el)=>{AUTO.cfg[p[1]]=+el.value;autoSave();const b=el.parentNode.querySelector('b');if(b)b.textContent=el.value+(/Pct|Weight/.test(p[1])?'%':/range|Range/.test(p[1])?'px':'')};
SYS.act.au_s=p=>{const i=+p[1];AUTO.cfg.skillSlots[i]=AUTO.cfg.skillSlots[i]?0:1;autoSave();refreshWin('auto',true)};
/* hooks */
(function(){autoLoad();
 const _kill=killMob;killMob=function(m){autoKill();return _kill.apply(this,arguments)};
 const _hk=uiHotkey;uiHotkey=function(k){if(k==='t'){autoToggle();return}return _hk.apply(this,arguments)};
 const _upd=update;update=function(dt){_upd(dt);try{autoUpdate(dt)}catch(e){console.error('auto',e)}};
})();
