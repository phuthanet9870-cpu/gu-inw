'use strict';
/* ===== Data tables: jobs, skills, items, monsters, maps (all names original) ===== */
const TS=32;
const RATES={base:3,job:3,drop:2,card:1};
const ELE=['neutral','water','earth','fire','wind','poison','holy','shadow','ghost','undead'];
const ELE_TH={neutral:'กลาง',water:'น้ำ',earth:'ดิน',fire:'ไฟ',wind:'ลม',poison:'พิษ',holy:'ศักดิ์สิทธิ์',shadow:'มืด',ghost:'วิญญาณ',undead:'อันเดด'};
const ELE_COL={neutral:'#c9c3b4',water:'#4da3ff',earth:'#a67c4a',fire:'#ff7a2a',wind:'#7be07b',poison:'#b265e0',holy:'#ffe27a',shadow:'#8a6ab8',ghost:'#b9a8ff',undead:'#8aa08a'};
// attacker element row -> defender element column (percent)
const ELT={
 neutral:[100,100,100,100,100,100,100,100,25,100],
 water:[100,25,100,150,50,100,75,100,100,100],
 earth:[100,100,100,50,150,125,75,100,100,100],
 fire:[100,50,150,25,100,100,75,100,100,125],
 wind:[100,150,50,100,25,100,75,100,100,100],
 poison:[100,100,125,100,100,0,75,50,100,50],
 holy:[100,100,100,100,100,100,0,125,100,150],
 shadow:[100,100,100,100,100,50,150,0,100,0],
 ghost:[25,100,100,100,100,100,100,100,150,100],
 undead:[100,100,100,100,100,50,100,100,100,0]
};
const SIZE_MOD={dagger:[100,75,50],sword:[75,100,75],axe:[50,75,100],mace:[75,100,100],bow:[100,100,75],staff:[100,100,100],fist:[100,100,100]};
const WPN_ASPD={fist:150,dagger:156,sword:150,axe:144,mace:148,bow:148,staff:146};
const WPN_TH={fist:'มือเปล่า',dagger:'มีดสั้น',sword:'ดาบ',axe:'ขวาน',mace:'กระบอง',bow:'ธนู',staff:'คฑา'};
const WPN_RANGE={fist:48,dagger:48,sword:52,axe:54,mace:52,bow:300,staff:48};
const ALLW=['dagger','sword','staff','mace','axe','bow'];

const JOBS={
 initiate:{n:'Initiate',th:'ผู้เริ่มต้น',tier:0,maxJ:10,hp:5,sp:2,w:['dagger','sword','staff','mace'],next:['vanguard','spellweaver','ranger','cleric','shade','artisan'],ic:'star'},
 vanguard:{n:'Vanguard',th:'แวนการ์ด',tier:1,maxJ:30,hp:6.5,sp:3,w:['sword','dagger','axe','mace'],next:['warlord'],ic:'shield'},
 spellweaver:{n:'Spellweaver',th:'สเปลล์วีฟเวอร์',tier:1,maxJ:30,hp:4,sp:6,w:['staff','dagger'],next:['archmage'],ic:'flame'},
 ranger:{n:'Ranger',th:'เรนเจอร์',tier:1,maxJ:30,hp:5,sp:3.5,w:['bow','dagger'],next:['sharpshooter'],ic:'arrow'},
 cleric:{n:'Cleric',th:'เคลอริก',tier:1,maxJ:30,hp:5,sp:5,w:['mace','staff'],next:['oracle'],ic:'cross'},
 shade:{n:'Shade',th:'เชด',tier:1,maxJ:30,hp:5.5,sp:3,w:['dagger','sword','bow'],next:['nightblade'],ic:'fang'},
 artisan:{n:'Artisan',th:'อาร์ติซาน',tier:1,maxJ:30,hp:5.5,sp:3,w:['axe','mace','sword','dagger'],next:['forgemaster'],ic:'coin'},
 warlord:{n:'Warlord',th:'วอร์ลอร์ด',tier:2,maxJ:40,hp:7.5,sp:4,w:['sword','axe','mace','dagger'],ic:'shield',from:'vanguard'},
 archmage:{n:'Archmage',th:'อาร์คเมจ',tier:2,maxJ:40,hp:4.5,sp:8,w:['staff','dagger'],ic:'flame',from:'spellweaver'},
 sharpshooter:{n:'Sharpshooter',th:'ชาร์ปชูตเตอร์',tier:2,maxJ:40,hp:5.5,sp:4.5,w:['bow','dagger'],ic:'arrow',from:'ranger'},
 oracle:{n:'Oracle',th:'ออราเคิล',tier:2,maxJ:40,hp:5.5,sp:7,w:['mace','staff'],ic:'cross',from:'cleric'},
 nightblade:{n:'Nightblade',th:'ไนต์เบลด',tier:2,maxJ:40,hp:6,sp:4,w:['dagger','sword','bow'],ic:'fang',from:'shade'},
 forgemaster:{n:'Forgemaster',th:'ฟอร์จมาสเตอร์',tier:2,maxJ:40,hp:7,sp:4,w:['axe','mace','sword','dagger'],ic:'hammer',from:'artisan'}
};

/* ---- Buffs (timed bonus sets) ---- */
const BUFFS={
 bless:{n:'Blessing',ic:'star',mod:l=>({str:l,dex:l,int:l})},
 agiup:{n:'Swift Wind',ic:'wind',mod:l=>({agi:2+l,spd:6+l*2})},
 aura:{n:'Aura Blade',ic:'sword',mod:l=>({atk:20*l})},
 quicken:{n:'Fury Quicken',ic:'bolt',mod:l=>({aspd:4+l})},
 focus:{n:'Focus',ic:'eye',mod:l=>({dexp:3*l,agip:3*l})},
 adren:{n:'Adrenaline',ic:'bolt',mod:l=>({aspd:6+l})},
 kyrie:{n:'Barrier',ic:'shield',mod:l=>({})},
 cloak:{n:'Shadow Cloak',ic:'ghost',mod:l=>({spd:10+l*2})},
 hide:{n:'Hidden',ic:'ghost',mod:l=>({})},
 haste:{n:'Haste',ic:'wind',mod:l=>({spd:30,aspd:5})},
 taunted:{n:'Taunted',ic:'skull',mod:l=>({})}
};
const STATUS_TH={stun:'มึน',freeze:'แข็ง',poison:'พิษ',slow:'ช้า',blind:'มืดบอด',silence:'เงียบ',sleep:'หลับ'};
const STATUS_COL={stun:'#ffd84d',freeze:'#9fe8ff',poison:'#b265e0',slow:'#8fa6ff',blind:'#777',silence:'#d0d0d0',sleep:'#c9b8ff'};

/* ---- Skills ---- */
const SKILLS={};
function sk(id,o){o.id=id;o.max=o.max||10;o.cast=o.cast||0;o.cd=o.cd===undefined?500:o.cd;o.sp=o.sp||(()=>5);o.req=o.req||[];SKILLS[id]=o;return o}
// initiate
sk('mend',{n:'Mend',job:'initiate',max:3,t:'heal',tgt:'self',sp:l=>3+l,cd:1500,amt:(l,P)=>20+l*25+P.int,ic:'heart',fx:'heal',d:'ฟื้นฟู HP ตนเอง'});
// vanguard
sk('crush',{n:'Crushing Blow',job:'vanguard',t:'phys',tgt:'enemy',rng:56,sp:l=>6+Math.ceil(l/2),dmg:l=>100+30*l,st:{k:'stun',c:l=>l>=6?(l-5)*6:0,d:3000},ic:'hammer',fx:'impact',d:'โจมตีรุนแรง ระดับสูงมีโอกาสทำให้มึน'});
sk('taunt',{n:'Taunt',job:'vanguard',t:'misc',tgt:'enemy',rng:140,sp:l=>4,cd:1500,ic:'skull',fx:'ring',d:'ยั่วยุให้มอนสเตอร์เป้าหมายมาโจมตี ลด DEF ชั่วคราว'});
sk('ironwill',{n:'Iron Will',job:'vanguard',t:'passive',ic:'shield',d:'MaxHP +2%/Lv และ DEF +1/Lv',bonus:l=>({maxhpp:2*l,def:l})});
sk('swordmastery',{n:'Blade Mastery',job:'vanguard',t:'passive',ic:'sword',d:'ATK +4/Lv เมื่อถือดาบ/มีดสั้น',bonus:(l,P)=>(P.wt==='sword'||P.wt==='dagger')?{atk:4*l}:{}});
sk('shock',{n:'Shockwave',job:'vanguard',t:'phys',tgt:'self',aoe:110,ele:'fire',sp:l=>22+l*2,cd:1500,dmg:l=>100+20*l,req:[['crush',5]],ic:'flame',fx:'shock',d:'คลื่นกระแทกรอบตัวธาตุไฟ'});
// warlord
sk('sweep',{n:'Sweeping Strike',job:'warlord',t:'phys',tgt:'self',aoe:130,sp:l=>14+l,cd:1200,dmg:l=>130+30*l,ic:'sword',fx:'sweep',d:'ฟาดกวาดรอบตัว'});
sk('aurab',{n:'Aura Blade',job:'warlord',max:5,t:'buff',tgt:'self',buff:'aura',dur:l=>120000,sp:l=>20+l*5,cd:2000,ic:'sword',fx:'buff',d:'ATK +20/Lv ชั่วคราว'});
sk('quick',{n:'Fury Quicken',job:'warlord',t:'buff',tgt:'self',buff:'quicken',dur:l=>30000+l*10000,sp:l=>14+l*4,cd:2000,req:[['aurab',2]],ic:'bolt',fx:'buff',d:'ความเร็วโจมตีเพิ่มขึ้น'});
// spellweaver
sk('ember',{n:'Ember Bolt',job:'spellweaver',t:'magic',tgt:'enemy',rng:240,ele:'fire',sp:l=>8+l*2,hits:l=>l,dmg:l=>100,cd:300,ic:'flame',fx:'bolt_fire',d:'ยิงลูกไฟ ธาตุไฟ จำนวนลูก=Lv'});
sk('frost',{n:'Frost Shard',job:'spellweaver',t:'magic',tgt:'enemy',rng:240,ele:'water',sp:l=>8+l*2,hits:l=>l,dmg:l=>100,cd:300,st:{k:'freeze',c:l=>3*l,d:3000},ic:'ice',fx:'bolt_ice',d:'ยิงเกล็ดน้ำแข็ง มีโอกาสแช่แข็ง'});
sk('gale',{n:'Gale Spark',job:'spellweaver',t:'magic',tgt:'enemy',rng:240,ele:'wind',sp:l=>8+l*2,hits:l=>l,dmg:l=>100,cd:300,ic:'bolt',fx:'bolt_wind',d:'ยิงสายฟ้า ธาตุลม'});
sk('pulse',{n:'Pulse Burst',job:'spellweaver',t:'magic',tgt:'enemy',rng:240,aoe:70,ele:'neutral',sp:l=>6+l,dmg:l=>70+10*l,cd:400,ic:'swirl',fx:'burst',d:'ระเบิดพลังงานแบบกลุ่ม ธาตุกลาง'});
sk('manaflow',{n:'Mana Flow',job:'spellweaver',t:'passive',ic:'swirl',d:'ฟื้น SP เร็วขึ้น และ MaxSP +2%/Lv',bonus:l=>({spreg:l,maxspp:2*l})});
// archmage
sk('meteor',{n:'Meteor Storm',job:'archmage',max:10,t:'magic',tgt:'ground',rng:300,aoe:110,ele:'fire',sp:l=>30+l*4,cast:1500,hits:l=>Math.min(7,2+Math.ceil(l/2)),dmg:l=>80+10*l,cd:2500,ic:'flame',fx:'meteor',d:'อุกกาบาตตกเป็นวง ธาตุไฟ'});
sk('thunder',{n:'Thunder Storm',job:'archmage',t:'magic',tgt:'ground',rng:300,aoe:100,ele:'wind',sp:l=>20+l*3,cast:1000,hits:l=>Math.ceil(l/2)+1,dmg:l=>80,cd:2000,ic:'bolt',fx:'thunder',d:'ฟ้าผ่าเป็นวง ธาตุลม'});
sk('blizzard',{n:'Blizzard Field',job:'archmage',t:'magic',tgt:'ground',rng:300,aoe:120,ele:'water',sp:l=>34+l*3,cast:1800,hits:l=>3,dmg:l=>60+12*l,cd:3000,st:{k:'slow',c:l=>40,d:5000},ic:'ice',fx:'blizzard',d:'พายุหิมะ ธาตุน้ำ ทำให้ช้า'});
sk('spellfocus',{n:'Spell Focus',job:'archmage',t:'passive',ic:'eye',d:'MATK +3%/Lv ลดเวลาร่าย',bonus:l=>({matkp:3*l,castr:2*l})});
// ranger
sk('volley',{n:'Twin Volley',job:'ranger',t:'phys',tgt:'enemy',rng:300,ranged:true,hits:l=>2,sp:l=>10+Math.ceil(l/2),dmg:l=>100+10*l,cd:500,ic:'arrow',fx:'arrow_hit',d:'ยิงธนู 2 ดอกติด'});
sk('rain',{n:'Arrow Rain',job:'ranger',t:'phys',tgt:'ground',rng:320,ranged:true,aoe:100,sp:l=>14+l,dmg:l=>80+10*l,cd:1500,req:[['volley',5]],ic:'arrow',fx:'rain',d:'ห่าธนูเป็นวง'});
sk('hawksight',{n:'Hawk Sight',job:'ranger',t:'passive',ic:'eye',d:'DEX +1/Lv และ HIT +2/Lv',bonus:l=>({dex:l,hit:2*l})});
sk('focus',{n:'Focus',job:'ranger',max:5,t:'buff',tgt:'self',buff:'focus',dur:l=>60000,sp:l=>20+l*3,cd:2000,req:[['hawksight',3]],ic:'eye',fx:'buff',d:'DEX/AGI +3%/Lv ชั่วคราว'});
// sharpshooter
sk('falcon',{n:'Falcon Strike',job:'sharpshooter',t:'phys',tgt:'enemy',rng:320,ranged:true,sp:l=>20+l*2,dmg:l=>200+40*l,cd:1500,ic:'wind',fx:'falcon',d:'เหยี่ยวโฉบ ความเสียหายสูง'});
sk('sharparrow',{n:'Sharp Arrow',job:'sharpshooter',t:'phys',tgt:'enemy',rng:320,ranged:true,sp:l=>14+l*2,cast:600,dmg:l=>250+30*l,cd:1000,ic:'arrow',fx:'arrow_hit',d:'ยิงแม่นพิเศษ'});
sk('beastbane',{n:'Beast Bane',job:'sharpshooter',t:'passive',ic:'fang',d:'ดาเมจต่อสัตว์/แมลง +4%/Lv',bonus:l=>({race:{beast:4*l,insect:4*l}})});
// cleric
sk('heal',{n:'Heal',job:'cleric',t:'heal',tgt:'ally',aoe:180,sp:l=>10+3*l,cast:0,cd:800,amt:(l,P)=>Math.floor((P.bl+P.int)/8)*(4+8*l),ic:'cross',fx:'heal',d:'ฟื้นฟู HP ตนเองและเพื่อนในปาร์ตี้ใกล้ๆ'});
sk('bless',{n:'Blessing',job:'cleric',t:'buff',tgt:'ally',aoe:180,buff:'bless',dur:l=>40000+l*20000,sp:l=>28,cd:1500,req:[['heal',3]],ic:'star',fx:'buff',d:'STR/DEX/INT +Lv'});
sk('agiup',{n:'Swift Wind',job:'cleric',t:'buff',tgt:'ally',aoe:180,buff:'agiup',dur:l=>40000+l*20000,sp:l=>18+3*l,cd:1500,req:[['heal',3]],ic:'wind',fx:'buff',d:'AGI เพิ่มและวิ่งเร็วขึ้น'});
sk('cure',{n:'Cure',job:'cleric',max:1,t:'misc',tgt:'self',sp:l=>15,cd:1500,ic:'cross',fx:'heal',d:'ล้างสถานะผิดปกติ'});
sk('smite',{n:'Smite',job:'cleric',t:'magic',tgt:'enemy',rng:240,ele:'holy',sp:l=>10+l,cast:800,dmg:l=>100+15*l,cd:700,req:[['heal',2]],ic:'sun',fx:'bolt_holy',d:'แสงศักดิ์สิทธิ์ ธาตุศักดิ์สิทธิ์'});
// oracle
sk('sanct',{n:'Sanctuary',job:'oracle',t:'misc',tgt:'ground',rng:200,aoe:90,sp:l=>40+l*3,cast:900,cd:3000,ic:'cross',fx:'rune',d:'วงศักดิ์สิทธิ์ฟื้นฟู HP ทุกวินาที'});
sk('holyburst',{n:'Holy Burst',job:'oracle',t:'magic',tgt:'self',aoe:130,ele:'holy',sp:l=>30+l*2,cast:700,dmg:l=>100+20*l,cd:2000,ic:'sun',fx:'holy',d:'ระเบิดแสงรอบตัว'});
sk('kyrie',{n:'Barrier',job:'oracle',max:5,t:'buff',tgt:'ally',aoe:180,buff:'kyrie',dur:l=>120000,sp:l=>20+l*2,cd:2000,ic:'shield',fx:'buff',d:'โล่ดูดซับดาเมจ'});
// shade
sk('envenom',{n:'Envenom',job:'shade',t:'phys',tgt:'enemy',rng:50,ele:'poison',sp:l=>10+Math.ceil(l/2),dmg:l=>100+15*l,st:{k:'poison',c:l=>4*l,d:12000},cd:600,ic:'fang',fx:'poison',d:'โจมตีธาตุพิษ มีโอกาสวางพิษ'});
sk('hide',{n:'Hide',job:'shade',max:5,t:'misc',tgt:'self',sp:l=>10,cd:1500,ic:'ghost',fx:'puff',d:'ซ่อนตัว มอนสเตอร์ส่วนใหญ่มองไม่เห็น'});
sk('doublestrike',{n:'Double Strike',job:'shade',t:'passive',ic:'fang',d:'ตีปกติมีโอกาส 5%/Lv โจมตี 2 ครั้ง (มีดสั้น)'});
sk('lightfeet',{n:'Light Feet',job:'shade',t:'passive',ic:'wind',d:'FLEE +3/Lv',bonus:l=>({flee:3*l})});
// nightblade
sk('sonic',{n:'Sonic Strike',job:'nightblade',t:'phys',tgt:'enemy',rng:56,hits:l=>5,sp:l=>16+l*2,dmg:l=>60+8*l,cd:1500,ic:'fang',fx:'impact',d:'ฟัน 5 ครั้งรวด'});
sk('cloakb',{n:'Shadow Cloak',job:'nightblade',max:5,t:'buff',tgt:'self',buff:'cloak',dur:l=>30000+l*10000,sp:l=>20,cd:2000,ic:'ghost',fx:'puff',d:'ซ่อนตัวและวิ่งเร็ว'});
sk('deadly',{n:'Deadly Edge',job:'nightblade',t:'passive',ic:'fang',d:'CRIT +2/Lv',bonus:l=>({crit:2*l})});
// artisan
sk('discount',{n:'Haggle',job:'artisan',t:'passive',ic:'coin',d:'ซื้อของถูกลง (สูงสุด 24% ที่ Lv10)',bonus:l=>({disc:l<10?l*2+4:24})});
sk('overcharge',{n:'Overcharge',job:'artisan',t:'passive',ic:'coin',d:'ขายของได้แพงขึ้น (สูงสุด 24%)',bonus:l=>({over:l<10?l*2+4:24})});
sk('coinstrike',{n:'Coin Strike',job:'artisan',t:'phys',tgt:'enemy',rng:52,ele:'fire',sp:l=>8,dmg:l=>150+50*l,cost:l=>100,cd:700,ic:'coin',fx:'impact',d:'โจมตีโดยเสียเงิน 100 Crowns ต่อครั้ง'});
sk('enlarge',{n:'Enlarge Capacity',job:'artisan',t:'passive',ic:'coin',d:'ความจุ +200/Lv',bonus:l=>({wgt:200*l})});
// forgemaster
sk('hammerfall',{n:'Hammer Fall',job:'forgemaster',t:'phys',tgt:'ground',rng:200,aoe:80,sp:l=>22+l*2,dmg:l=>150+30*l,st:{k:'stun',c:l=>10+l*5,d:4000},cd:2000,ic:'hammer',fx:'shock',d:'ทุบพื้นเป็นวง มีโอกาสทำให้มึน'});
sk('adrenaline',{n:'Adrenaline Rush',job:'forgemaster',max:5,t:'buff',tgt:'self',buff:'adren',dur:l=>60000+l*30000,sp:l=>25+l*3,cd:2000,ic:'bolt',fx:'buff',d:'ความเร็วโจมตีเพิ่มขึ้น'});
sk('perfection',{n:'Weapon Perfection',job:'forgemaster',t:'passive',ic:'hammer',d:'ATK อาวุธ +2%/Lv',bonus:l=>({atkp:2*l})});
// ember bolt cast fix
SKILLS.ember.cast=400;SKILLS.frost.cast=400;SKILLS.gale.cast=400;
const JOB_SKILLS={};for(const id in SKILLS){(JOB_SKILLS[SKILLS[id].job]=JOB_SKILLS[SKILLS[id].job]||[]).push(id)}

/* ---- Items ---- */
const ITEMS={};
function I(id,n,type,o){o=o||{};ITEMS[id]=Object.assign({id,n,type,w:1,price:0},o);return ITEMS[id]}
const SLOT_TH={weapon:'อาวุธ',shield:'โล่',head:'หมวก',armor:'เกราะ',garment:'ผ้าคลุม',shoes:'รองเท้า',acc:'เครื่องประดับ'};
// consumables
I('herb_red','Crimson Herb','use',{w:1,price:18,hp:45,ic:['herb','#d94a4a'],d:'ฟื้น HP 45'});
I('tonic','Crimson Tonic','use',{w:3,price:50,hp:105,ic:['pot','#e0453d'],d:'ฟื้น HP 105'});
I('draught','Ruby Draught','use',{w:5,price:200,hp:325,ic:['pot','#ff2a5a'],d:'ฟื้น HP 325'});
I('sp_tonic','Azure Tonic','use',{w:3,price:120,sp:60,ic:['pot','#3d8bff'],d:'ฟื้น SP 60'});
I('sp_draught','Sapphire Draught','use',{w:5,price:500,sp:150,ic:['pot','#2a5bff'],d:'ฟื้น SP 150'});
I('antidote','Antidote Leaf','use',{w:1,price:40,cure:['poison'],ic:['herb','#58c16a'],d:'แก้พิษ'});
I('panacea','Panacea Salve','use',{w:2,price:300,cure:['poison','blind','silence','slow','stun','freeze','sleep'],ic:['pot','#f0e68c'],d:'แก้สถานะผิดปกติทั้งหมด'});
I('feather','Homing Feather','use',{w:1,price:60,warp:'save',ic:['feather','#f4f1e8'],d:'วาร์ปกลับจุดเซฟ'});
// ammo
I('arrow_iron','Iron Arrow','ammo',{w:.1,price:2,atk:1,ic:['arrow','#b9c0c8'],d:'ลูกธนูเหล็ก'});
I('arrow_fire','Ember Arrow','ammo',{w:.1,price:9,atk:4,ele:'fire',ic:['arrow','#ff7a2a'],d:'ลูกธนูธาตุไฟ'});
// ores
I('ore_w','Rough Ore','etc',{w:10,price:150,ic:['ore','#a8b0b8'],d:'แร่สำหรับตีบวกอาวุธ Lv1'});
I('ore_w2','Tempered Ore','etc',{w:10,price:600,ic:['ore','#6fd0ff'],d:'แร่สำหรับตีบวกอาวุธ Lv2'});
I('ore_a','Bolt Plate','etc',{w:10,price:200,ic:['ore','#d0a85a'],d:'แผ่นโลหะสำหรับตีบวกเกราะ'});
// loot
[['gloop_jelly','Gloop Jelly',6,'#7fd6ff'],['sprout_leaf','Sprout Leaf',8,'#6fcf5a'],['rabbit_pelt','Burrow Pelt',22,'#d6c2a0'],['stinger','Wasp Stinger',40,'#f2c94c'],['wolf_fang','Dusk Fang',90,'#e8e4d8'],['bat_wing','Bat Wing',60,'#5a4a7a'],['moss_clump','Moss Clump',48,'#4f8f3a'],['spore','Spore Dust',70,'#c98fe0'],['old_bone','Old Bone',80,'#e8e4d8'],['ghoul_claw','Ghoul Claw',140,'#8aa08a'],['ember_core','Ember Core',220,'#ff7a2a'],['slug_slime','Magma Slime',180,'#ff5a1f'],['scorp_tail','Scorpion Tail',260,'#b265e0'],['wraith_ash','Wraith Ash',300,'#b9a8ff'],['crown_shard','Hollow Crown Shard',5000,'#ffd24a'],['wyrm_scale','Wyrm Scale',8000,'#ff3b30']].forEach(([id,n,p,c])=>I(id,n,'etc',{w:1,price:p,ic:['gem',c],d:'ของดรอป ขายได้'}));
// weapons
function W(id,n,wt,atk,o){I(id,n,'weapon',Object.assign({slot:'weapon',wt,atk,wlv:1,slots:0,req:1,matk:0,w:30,ic:[wt,'#b9c0c8']},o))}
W('iron_dirk','Iron Dirk','dagger',17,{slots:3,price:50,w:10,ic:['dagger','#b9c0c8']});
W('steel_stiletto','Steel Stiletto','dagger',32,{slots:3,price:800,w:10,req:12,wlv:2,ic:['dagger','#dfe8f0']});
W('venom_fang','Venom Fang','dagger',44,{slots:1,price:3000,w:10,req:20,wlv:2,ele:'poison',ic:['dagger','#b265e0']});
W('rusty_blade','Rusty Blade','sword',25,{slots:3,price:100,w:50,ic:['sword','#9a8a7a']});
W('knight_saber','Knight Saber','sword',55,{slots:2,price:1800,w:60,req:14,wlv:2,ic:['sword','#dfe8f0']});
W('flame_brand','Flame Brand','sword',82,{slots:1,price:8000,w:70,req:24,wlv:2,ele:'fire',ic:['sword','#ff7a2a']});
W('hand_axe','Hand Axe','axe',38,{slots:3,price:500,w:60,req:10,ic:['axe','#b9c0c8']});
W('battle_axe','Battle Axe','axe',82,{slots:2,price:3500,w:90,req:22,wlv:2,ic:['axe','#dfe8f0']});
W('wood_mace','Wooden Mace','mace',15,{slots:3,price:60,w:40,ic:['mace','#a67c4a']});
W('cleric_hammer','Cleric Hammer','mace',48,{slots:2,price:1500,w:60,req:14,wlv:2,ic:['mace','#ffe27a']});
W('short_bow','Short Bow','bow',15,{slots:3,price:100,w:30,ic:['bow','#a67c4a']});
W('hunter_bow','Hunter Bow','bow',42,{slots:2,price:1400,w:40,req:12,wlv:2,ic:['bow','#7bd88f']});
W('gale_longbow','Gale Longbow','bow',66,{slots:1,price:4500,w:50,req:25,wlv:2,ele:'wind',ic:['bow','#7be07b']});
W('oak_rod','Oak Rod','staff',10,{slots:3,price:80,w:30,matk:15,ic:['staff','#a67c4a']});
W('arcane_staff','Arcane Staff','staff',15,{slots:2,price:2000,w:40,req:14,wlv:2,matk:45,ic:['staff','#8a90ff']});
W('starfall_staff','Starfall Staff','staff',20,{slots:1,price:7000,w:50,req:28,wlv:2,matk:90,ic:['staff','#ffe27a']});
// armor pieces
function A(id,n,slot,def,o){I(id,n,slot==='armor'?'armor':slot,Object.assign({slot,def,mdef:0,slots:0,req:1,w:30,price:0,ic:[slot,'#9aa5b1']},o))}
A('cloth_tunic','Cloth Tunic','armor',4,{slots:1,price:40,w:20,ic:['armor','#d8c9a8']});
A('leather_vest','Leather Vest','armor',8,{slots:1,price:300,w:40,req:5,ic:['armor','#a67c4a']});
A('chain_mail','Chain Mail','armor',24,{slots:1,price:1800,w:120,req:15,ic:['armor','#aab4c8']});
A('plate_mail','Plate Mail','armor',40,{slots:1,price:7000,w:200,req:30,jobs:['vanguard','warlord','artisan','forgemaster'],ic:['armor','#dfe8f0']});
A('mage_robe','Mage Robe','armor',10,{slots:1,price:1400,w:30,req:10,mdef:10,ic:['armor','#4a63c9']});
A('buckler','Buckler','shield',6,{slots:1,price:400,w:40,ic:['shield','#a67c4a']});
A('guard_shield','Guard Shield','shield',13,{slots:1,price:3000,w:70,req:18,ic:['shield','#aab4c8']});
A('hooded_cape','Hooded Cape','garment',3,{slots:1,price:500,w:20,mdef:3,ic:['cape','#6a5a8a']});
A('wander_cloak','Wanderer Cloak','garment',6,{slots:1,price:4000,w:25,req:20,mdef:5,bonus:{flee:6},ic:['cape','#3f8f5a']});
A('sandals','Sandals','shoes',3,{slots:1,price:200,w:20,ic:['boots','#c9a66b']});
A('leather_boots','Leather Boots','shoes',6,{slots:1,price:1500,w:40,req:12,ic:['boots','#7a5a3a']});
A('straw_hat','Straw Hat','head',2,{slots:1,price:100,w:5,hg:'straw',ic:['hat','#e8d27a']});
A('iron_cap','Iron Cap','head',5,{slots:1,price:600,w:20,req:8,hg:'cap',ic:['hat','#aab4c8']});
A('mage_hat','Mage Hat','head',3,{slots:1,price:1000,w:10,req:8,mdef:5,hg:'wiz',bonus:{maxsp:30},ic:['hat','#4a63c9']});
A('gold_circlet','Gold Circlet','head',6,{slots:0,price:5000,w:10,req:25,hg:'crown',bonus:{int:1,luk:1},ic:['hat','#ffd24a']});
A('copper_ring','Copper Ring','acc',0,{price:600,w:5,bonus:{str:1},ic:['ring','#d08a4a']});
A('ruby_ring','Ruby Ring','acc',0,{price:2500,w:5,req:15,bonus:{atk:6},ic:['ring','#ff3b5a']});
A('jade_pendant','Jade Pendant','acc',0,{price:2500,w:5,req:15,bonus:{maxhp:120},ic:['ring','#3fcf8f']});
A('silver_clip','Silver Clip','acc',0,{price:3500,w:5,req:20,bonus:{aspd:2,flee:4},ic:['ring','#dfe8f0']});
// cards
[['gloop_card','Gloop Card','weapon',{luk:2,crit:1},'#7fd6ff'],['sprout_card','Sprout Card','armor',{maxhp:100},'#6fcf5a'],['burrow_card','Burrow Card','garment',{flee:10},'#d6c2a0'],['wasp_card','Wasp Card','weapon',{hit:20,race:{insect:20}},'#f2c94c'],['wolf_card','Dusk Wolf Card','weapon',{race:{beast:20}},'#e8e4d8'],['bat_card','Cave Bat Card','shoes',{flee:5,agi:1},'#5a4a7a'],['moss_card','Mossling Card','shield',{mdef:6},'#4f8f3a'],['spore_card','Spore Cap Card','armor',{vit:1,hpreg:2},'#c98fe0'],['bone_card','Pikeman Card','head',{int:1,maxsp:20},'#e8e4d8'],['ghoul_card','Ghoul Card','weapon',{race:{undead:20}},'#8aa08a'],['imp_card','Cinder Imp Card','weapon',{atk:8},'#ff7a2a'],['slug_card','Magma Slug Card','armor',{def:4},'#ff5a1f'],['scorp_card','Scorpion Card','weapon',{luk:3,hit:10},'#b265e0'],['wraith_card','Ash Wraith Card','garment',{mdef:10},'#b9a8ff'],['king_card','Hollow King Card','weapon',{atkp:10},'#ffd24a'],['wyrm_card','Infernal Wyrm Card','armor',{maxhpp:10,def:5},'#ff3b30']].forEach(([id,n,cs,bonus,c])=>I(id,n,'card',{w:1,price:20,cs,bonus,ic:['card',c],d:'การ์ดสำหรับเจาะ'+SLOT_TH[cs]}));

/* ---- Monsters ---- */
const MOBS={};
function M(id,n,lv,o){const def=Object.assign({id,n,lv,hp:50,atk:[5,8],def:0,mdef:0,exp:0,jexp:0,ele:'neutral',race:'formless',size:1,spd:70,mode:'p',sight:180,rng:36,drops:[],hit:lv+15,flee:lv+5,spr:id,rsp:12},o);
 def.exp=def.exp||Math.max(2,Math.floor(lv*lv*.5+lv*2));def.jexp=def.jexp||Math.max(1,Math.floor(def.exp*.7));MOBS[id]=def}
M('gloop','Gloop',1,{hp:50,atk:[7,9],ele:'water',race:'plant',size:0,spd:60,mode:'p',drops:[['gloop_jelly',7000],['herb_red',700],['iron_dirk',10],['gloop_card',20]]});
M('sproutling','Sproutling',3,{hp:90,atk:[10,14],def:3,ele:'earth',race:'plant',size:0,spd:55,mode:'p',drops:[['sprout_leaf',5500],['herb_red',1000],['copper_ring',15],['sprout_card',20]]});
M('burrowkin','Burrowkin',5,{hp:150,atk:[14,20],def:4,ele:'earth',race:'beast',size:0,spd:100,mode:'p',drops:[['rabbit_pelt',5500],['herb_red',1200],['wood_mace',20],['burrow_card',20]]});
M('waspling','Waspling',7,{hp:210,atk:[20,28],def:5,flee:30,ele:'wind',race:'insect',size:0,spd:130,mode:'a',sight:200,drops:[['stinger',6000],['tonic',500],['sandals',20],['wasp_card',20]]});
M('duskwolf','Dusk Wolf',10,{hp:420,atk:[34,44],def:10,ele:'shadow',race:'beast',size:1,spd:115,mode:'a',sight:220,drops:[['wolf_fang',5000],['tonic',800],['hand_axe',15],['wolf_card',20],['leather_boots',10]]});
M('cavebat','Cave Bat',12,{hp:380,atk:[38,48],def:4,flee:50,ele:'wind',race:'beast',size:0,spd:140,mode:'a',sight:240,st:{k:'blind',c:6,d:6000},drops:[['bat_wing',5500],['tonic',700],['short_bow',20],['bat_card',20]]});
M('sporecap','Spore Cap',14,{hp:620,atk:[44,58],def:12,ele:'earth',race:'plant',size:1,spd:45,mode:'p',st:{k:'poison',c:10,d:10000},drops:[['spore',5500],['antidote',1500],['spore_card',20],['mage_hat',8]]});
M('mossling','Mossling',16,{hp:900,atk:[55,72],def:20,mdef:10,ele:'earth',race:'formless',size:1,spd:65,mode:'h',drops:[['moss_clump',6000],['draught',400],['buckler',50],['moss_card',20],['ore_w',300]]});
M('pikeman','Skeleton Pikeman',18,{hp:1100,atk:[68,88],def:25,ele:'undead',race:'undead',size:1,spd:90,mode:'a',sight:220,drops:[['old_bone',5500],['draught',500],['knight_saber',15],['bone_card',20],['ore_a',300]]});
M('ghoul','Ghoul',22,{hp:1700,atk:[82,108],def:22,mdef:15,ele:'undead',race:'undead',size:1,spd:80,mode:'a',sight:220,st:{k:'poison',c:12,d:12000},drops:[['ghoul_claw',5500],['draught',700],['chain_mail',20],['ghoul_card',20],['ore_w2',250]]});
M('hollowking','Hollow King',30,{hp:22000,atk:[190,260],def:40,mdef:30,exp:9000,jexp:6000,mvp:5000,mvpJ:0,ele:'undead',race:'undead',size:2,spd:85,mode:'a',sight:300,rng:60,rsp:120,boss:true,st:{k:'stun',c:12,d:3000},
 drops:[['crown_shard',10000],['draught',6000],['sp_draught',4000],['gold_circlet',500],['flame_brand',300],['king_card',1]],mvpDrops:[['crown_shard',5000],['gold_circlet',3000],['plate_mail',1500]]});
M('cinderimp','Cinder Imp',26,{hp:2300,atk:[92,118],def:25,mdef:30,flee:60,ele:'fire',race:'demon',size:0,spd:125,mode:'a',sight:260,rng:150,drops:[['ember_core',5500],['draught',800],['wander_cloak',15],['imp_card',20]]});
M('magmaslug','Magma Slug',28,{hp:3400,atk:[105,130],def:45,mdef:20,ele:'fire',race:'formless',size:1,spd:48,mode:'p',drops:[['slug_slime',6000],['sp_draught',500],['guard_shield',20],['slug_card',20],['ore_w2',300]]});
M('scorpion','Scorch Scorpion',32,{hp:4000,atk:[120,150],def:40,ele:'poison',race:'insect',size:1,spd:95,mode:'a',sight:230,st:{k:'poison',c:20,d:15000},drops:[['scorp_tail',5500],['panacea',600],['battle_axe',15],['scorp_card',20]]});
M('ashwraith','Ash Wraith',36,{hp:4900,atk:[135,170],def:30,mdef:45,flee:70,ele:'ghost',race:'undead',size:1,spd:100,mode:'a',sight:260,st:{k:'silence',c:12,d:8000},drops:[['wraith_ash',5500],['sp_draught',700],['starfall_staff',10],['wraith_card',20],['venom_fang',20]]});
M('infernalwyrm','Infernal Wyrm',45,{hp:42000,atk:[320,430],def:70,mdef:50,exp:30000,jexp:20000,mvp:15000,ele:'fire',race:'dragon',size:2,spd:95,mode:'a',sight:340,rng:170,rsp:120,boss:true,st:{k:'stun',c:15,d:3000},
 drops:[['wyrm_scale',10000],['draught',8000],['sp_draught',6000],['ruby_ring',700],['silver_clip',500],['wyrm_card',1]],mvpDrops:[['wyrm_scale',6000],['silver_clip',3000],['starfall_staff',1200]]});

/* ---- Maps ---- */
const MAPS={
 town:{n:'Lumenhold',th:'ลูเมนโฮลด์',w:48,h:48,theme:'town',safe:true,seed:11,start:[24,26],warps:[{x:24,y:44,to:'field',tx:32,ty:5}],spawns:[]},
 field:{n:'Verdant Reach',th:'ทุ่งเวอร์แดนท์',w:64,h:64,theme:'field',seed:23,start:[32,5],warps:[{x:32,y:3,to:'town',tx:24,ty:42},{x:32,y:60,to:'cave',tx:28,ty:5}],spawns:[['gloop',18],['sproutling',14],['burrowkin',12],['waspling',10],['duskwolf',8]]},
 cave:{n:'Hollow Depths',th:'ถ้ำฮอลโลว์',w:56,h:56,theme:'cave',seed:37,start:[28,5],warps:[{x:28,y:3,to:'field',tx:32,ty:58},{x:28,y:52,to:'waste',tx:28,ty:5}],spawns:[['cavebat',12],['sporecap',8],['mossling',10],['pikeman',10],['ghoul',8],['hollowking',1]]},
 waste:{n:'Ember Wastes',th:'ทะเลทรายเอมเบอร์',w:56,h:56,theme:'waste',seed:53,start:[28,5],warps:[{x:28,y:3,to:'cave',tx:28,ty:50}],spawns:[['cinderimp',10],['magmaslug',8],['scorpion',10],['ashwraith',8],['infernalwyrm',1]]}
};

/* ---- Town NPCs ---- */
const NPCS=[
 {id:'shop',n:'Merchant Orla',th:'พ่อค้าออร์ลา',x:19,y:24,map:'town',look:{c:'#9a6b3a',h:'#6b4a2a',k:'artisan'}},
 {id:'storage',n:'Vault Keeper',th:'ผู้ดูแลคลัง',x:29,y:24,map:'town',look:{c:'#3d4a63',h:'#d8d8e8',k:'robe'}},
 {id:'job',n:'Master Veyra',th:'อาจารย์เวย์ร่า',x:24,y:20,map:'town',look:{c:'#7a3fc4',h:'#e8e8f0',k:'robe'}},
 {id:'heal',n:'Hearth Keeper',th:'ผู้พิทักษ์เตาไฟ',x:20,y:29,map:'town',look:{c:'#f0ead6',h:'#c9822f',k:'cleric'}},
 {id:'smith',n:'Master Brann',th:'ช่างตีเหล็กแบรนน์',x:28,y:29,map:'town',look:{c:'#6b4a2a',h:'#555',k:'artisan'}},
 {id:'quest',n:'Clerk Lyra',th:'เสมียนไลร่า',x:24,y:32,map:'town',look:{c:'#2f8f9f',h:'#6b4a2a',k:'armor'}}
];
const SHOP_STOCK=['herb_red','tonic','draught','sp_tonic','sp_draught','antidote','panacea','feather','arrow_iron','arrow_fire','ore_w','ore_a','iron_dirk','rusty_blade','hand_axe','wood_mace','short_bow','oak_rod','cloth_tunic','leather_vest','buckler','sandals','straw_hat','hooded_cape','copper_ring'];
const QUESTS=[
 {t:'gloop',n:8,exp:40,jexp:30,gold:60,txt:'กำจัด Gloop 8 ตัว'},
 {t:'sproutling',n:8,exp:150,jexp:100,gold:150,item:['tonic',5],txt:'กำจัด Sproutling 8 ตัว'},
 {t:'burrowkin',n:10,exp:350,jexp:240,gold:300,item:['leather_vest',1],txt:'ล่า Burrowkin 10 ตัว'},
 {t:'waspling',n:10,exp:800,jexp:560,gold:500,item:['antidote',5],txt:'กำจัด Waspling 10 ตัว'},
 {t:'duskwolf',n:10,exp:1800,jexp:1200,gold:900,item:['hunter_bow',1],txt:'ล่า Dusk Wolf 10 ตัว'},
 {t:'pikeman',n:12,exp:5000,jexp:3500,gold:2000,item:['draught',10],txt:'ทำลาย Skeleton Pikeman 12 ตัว'},
 {t:'ghoul',n:10,exp:9000,jexp:6000,gold:4000,item:['chain_mail',1],txt:'กำจัด Ghoul 10 ตัวในถ้ำ'},
 {t:'hollowking',n:1,exp:25000,jexp:15000,gold:15000,item:['sp_draught',20],txt:'สังหาร Hollow King ราชันแห่งถ้ำ'},
 {t:'scorpion',n:12,exp:20000,jexp:14000,gold:9000,txt:'กำจัด Scorch Scorpion 12 ตัว'},
 {t:'infernalwyrm',n:1,exp:90000,jexp:60000,gold:50000,item:['ruby_ring',1],txt:'สังหาร Infernal Wyrm เจ้าแห่งเอมเบอร์!'}
];
const baseNeed=lv=>Math.floor(10*Math.pow(lv,2.2));
const jobNeed=lv=>Math.floor(8*Math.pow(lv,2.1));
const MAXBASE=60;
