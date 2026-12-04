'use strict';
/* ===== Procedural art: sprites, icons, effects, tiles. Everything is drawn by code. ===== */
const PX=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w||1,h||1)};
const dot=(g,x,y,w)=>g.fillRect(Math.round(x),Math.round(y),w||1,w||1);
function ell(g,c,cx,cy,rx,ry){g.fillStyle=c;rx=Math.max(.5,rx);ry=Math.max(.5,ry);for(let y=-Math.ceil(ry);y<=Math.ceil(ry);y++)for(let x=-Math.ceil(rx);x<=Math.ceil(rx);x++)if(x*x/(rx*rx)+y*y/(ry*ry)<=1)g.fillRect(Math.round(cx+x),Math.round(cy+y),1,1)}
function line(g,c,x0,y0,x1,y1){g.fillStyle=c;x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(let n=0;n<300;n++){g.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
function poly(g,c,pts){g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function shade(hex,a){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=c=>Math.max(0,Math.min(255,Math.round(a>0?c+(255-c)*a:c*(1+a))));return'#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}
function crisp(g,x0,y0,w,h,out){const id=g.getImageData(x0,y0,w,h),d=id.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;
 if(out){const o=new Uint8ClampedArray(d),nb=(xx,yy)=>xx>=0&&yy>=0&&xx<w&&yy<h&&d[(yy*w+xx)*4+3]>0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3])continue;if(nb(x-1,y)||nb(x+1,y)||nb(x,y-1)||nb(x,y+1)){o[i]=22;o[i+1]=14;o[i+2]=30;o[i+3]=255}}d.set(o)}
 g.putImageData(id,x0,y0)}
function mkSheet(cols,rows,cw,ch,fn,out){const c=document.createElement('canvas');c.width=cols*cw;c.height=rows*ch;const g=c.getContext('2d');
 for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){g.save();g.translate(k*cw,r*ch);g.beginPath();g.rect(0,0,cw,ch);g.clip();fn(g,k,r);g.restore();if(out!==false)crisp(g,k*cw,r*ch,cw,ch,true)}return c}
function hsh(x,y,z){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(z|0,1274126177);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- Icons (items + skills), 24x24 ---------- */
const GL={
 sword(g,c){line(g,c,8,16,19,5);line(g,shade(c,.5),9,16,20,5);line(g,'#c9a24a',6,14,10,18);line(g,'#6b4a2a',7,17,4,20);PX(g,'#c9a24a',3,21)},
 dagger(g,c){line(g,c,10,14,17,7);line(g,shade(c,.5),11,14,18,7);line(g,'#c9a24a',8,12,12,16);line(g,'#6b4a2a',9,15,6,18)},
 axe(g,c){line(g,'#6b4a2a',6,20,17,6);poly(g,c,[[12,4],[20,7],[19,13],[14,10]]);poly(g,shade(c,.4),[[13,5],[18,7],[16,9]])},
 mace(g,c){line(g,'#6b4a2a',6,20,15,10);ell(g,c,16,8,4,4);ell(g,shade(c,.4),15,7,2,2);for(const[x,y]of[[16,3],[21,8],[16,13],[11,8]])PX(g,shade(c,-.2),x,y)},
 bow(g,c){for(let a=-70;a<=70;a+=8){const r=a*Math.PI/180;PX(g,c,7+Math.cos(r)*9,12+Math.sin(r)*9)}const t=70*Math.PI/180;line(g,'#eee',7+Math.cos(t)*9,12-Math.sin(t)*9,7+Math.cos(t)*9,12+Math.sin(t)*9)},
 staff(g,c){line(g,'#6b4a2a',6,21,16,9);ell(g,c,17,7,3.5,3.5);ell(g,'#fff',16,6,1,1)},
 armor(g,c){poly(g,c,[[7,5],[17,5],[21,9],[17,11],[17,20],[7,20],[7,11],[3,9]]);poly(g,shade(c,.35),[[9,6],[12,6],[12,19],[9,19]]);PX(g,shade(c,-.4),10,5,4,2)},
 shield(g,c){poly(g,c,[[5,4],[19,4],[19,12],[12,21],[5,12]]);line(g,shade(c,.5),12,5,12,18);line(g,shade(c,.5),6,9,18,9)},
 cape(g,c){poly(g,c,[[8,4],[16,4],[20,20],[4,20]]);poly(g,shade(c,-.25),[[12,6],[16,4],[20,20],[13,20]]);PX(g,'#ffd24a',11,5,2,2)},
 boots(g,c){poly(g,c,[[8,4],[14,4],[14,13],[20,15],[20,20],[8,20]]);PX(g,shade(c,.4),9,5,3,2);PX(g,'#3a2a1a',8,19,12,2)},
 hat(g,c){ell(g,c,12,16,9,3);poly(g,shade(c,-.15),[[7,16],[9,6],[15,6],[17,16]]);PX(g,shade(c,.5),10,7,2,5)},
 ring(g,c){for(let a=0;a<360;a+=15){const r=a*Math.PI/180;PX(g,'#e6c36a',12+Math.cos(r)*6,14+Math.sin(r)*6,2,2)}ell(g,c,12,7,3,3);PX(g,'#fff',11,6)},
 pot(g,c){PX(g,'#8a5a2b',10,3,4,2);PX(g,'#cfe8f0',10,5,4,4);ell(g,c,12,15,6,6);ell(g,shade(c,.5),10,13,2,2);PX(g,shade(c,-.35),8,19,8,1)},
 herb(g,c){line(g,'#3f8f3a',12,21,12,8);ell(g,c,9,9,3,2);ell(g,c,15,8,3,2);ell(g,shade(c,.3),12,5,2,3);line(g,'#3f8f3a',12,16,8,13);line(g,'#3f8f3a',12,14,16,11)},
 feather(g,c){poly(g,c,[[5,20],[8,12],[15,5],[19,5],[18,10],[11,17]]);line(g,shade(c,-.3),5,20,17,6)},
 ore(g,c){poly(g,c,[[4,16],[7,8],[13,5],[19,9],[20,17],[12,20]]);poly(g,shade(c,.45),[[8,9],[13,6],[15,10],[10,12]]);PX(g,shade(c,-.3),14,15,4,3)},
 gem(g,c){poly(g,c,[[12,3],[20,10],[12,21],[4,10]]);poly(g,shade(c,.5),[[12,3],[20,10],[12,10]]);poly(g,shade(c,-.3),[[12,10],[20,10],[12,21]])},
 card(g,c){PX(g,'#f4efe0',6,2,12,19);PX(g,'#3a2f2a',6,2,12,1);PX(g,'#3a2f2a',6,20,12,1);PX(g,c,8,4,8,8);ell(g,shade(c,.5),11,7,1.5,1.5);for(let y=14;y<19;y+=2)PX(g,'#8a7a60',8,y,8,1)},
 arrow(g,c){line(g,'#d8c488',5,19,18,6);poly(g,c,[[20,4],[14,6],[18,10]]);line(g,'#6fcf7a',5,19,5,14);line(g,'#6fcf7a',5,19,10,19)},
 star(g,c){const p=[];for(let i=0;i<10;i++){const r=i%2?4:9,a=-Math.PI/2+i*Math.PI/5;p.push([12+Math.cos(a)*r,12+Math.sin(a)*r])}poly(g,c,p);ell(g,shade(c,.6),12,12,2,2)},
 flame(g,c){poly(g,c,[[12,2],[18,10],[19,16],[15,21],[9,21],[5,16],[7,10],[10,12]]);poly(g,shade(c,.5),[[12,10],[15,16],[13,20],[10,20],[9,16]])},
 ice(g,c){for(let a=0;a<3;a++){const r=a*Math.PI/3;line(g,c,12+Math.cos(r)*10,12+Math.sin(r)*10,12-Math.cos(r)*10,12-Math.sin(r)*10)}ell(g,'#fff',12,12,2,2)},
 bolt(g,c){poly(g,c,[[14,2],[6,13],[11,13],[9,22],[18,9],[12,9]]);poly(g,shade(c,.5),[[13,5],[9,12],[13,12]])},
 cross(g,c){PX(g,c,9,3,6,18);PX(g,c,3,9,18,6);PX(g,shade(c,.5),10,4,2,16);PX(g,shade(c,.5),4,10,16,2)},
 fang(g,c){poly(g,c,[[4,5],[12,5],[9,20]]);poly(g,c,[[12,5],[20,5],[15,20]]);PX(g,shade(c,.6),6,6,3,3)},
 eye(g,c){ell(g,c,12,12,10,5);ell(g,'#fff',12,12,7,3);ell(g,c,12,12,3,3);PX(g,'#111',12,12,1,1)},
 hammer(g,c){line(g,'#6b4a2a',7,20,15,10);PX(g,c,11,3,11,7);PX(g,shade(c,.45),11,3,11,2)},
 wind(g,c){for(const y of[7,12,17]){for(let x=3;x<19;x++)PX(g,c,x,y+Math.round(Math.sin(x*.7+y)*1.5))}PX(g,c,19,6,2,2);PX(g,c,20,12,2,2);PX(g,c,18,16,2,2)},
 coin(g,c){ell(g,'#c9a24a',12,12,9,9);ell(g,c,12,12,7,7);PX(g,'#8a6a1a',11,7,2,10);PX(g,'#8a6a1a',9,9,6,1);PX(g,'#8a6a1a',9,14,6,1)},
 heart(g,c){ell(g,c,8,9,4,4);ell(g,c,16,9,4,4);poly(g,c,[[4,11],[20,11],[12,21]]);PX(g,'#fff',7,7,2,2)},
 swirl(g,c){for(let t=0;t<6.3*1.6;t+=.12){const r=1+t*1.4;PX(g,c,12+Math.cos(t)*r,12+Math.sin(t)*r,2,2)}},
 skull(g,c){ell(g,c,12,10,8,7);PX(g,c,8,14,8,5);PX(g,'#111',8,9,3,3);PX(g,'#111',13,9,3,3);PX(g,'#111',11,15,2,3)},
 sun(g,c){ell(g,c,12,12,5,5);for(let a=0;a<360;a+=45){const r=a*Math.PI/180;line(g,c,12+Math.cos(r)*7,12+Math.sin(r)*7,12+Math.cos(r)*10,12+Math.sin(r)*10)}},
 ghost(g,c){poly(g,c,[[6,20],[6,10],[9,4],[15,4],[18,10],[18,20],[15,17],[12,20],[9,17]]);PX(g,'#111',9,10,2,3);PX(g,'#111',14,10,2,3)}
};
const iconCache={};
function iconURL(desc,skill){const key=JSON.stringify(desc)+(skill?'s':'');if(iconCache[key])return iconCache[key];
 const c=document.createElement('canvas');c.width=c.height=24;const g=c.getContext('2d');
 if(skill){g.fillStyle='#241c33';g.fillRect(1,1,22,22);g.fillStyle=desc[2]||'#c9a24a';g.fillRect(0,2,24,1);g.fillRect(0,21,24,1);g.fillRect(2,0,1,24);g.fillRect(21,0,1,24)}
 (GL[desc[0]]||GL.gem)(g,desc[1]);if(!skill)crisp(g,0,0,24,24,true);
 return iconCache[key]=c.toDataURL()}
const itemIcon=id=>iconURL(ITEMS[id].ic||['gem','#aaa']);
const skillIcon=id=>{const s=SKILLS[id],col=ELE_COL[s.ele]||(s.t==='heal'||s.buff?'#9fe8b0':'#ffd24a');return iconURL([s.ic||'star',col,col],true)};
const buffIcon=k=>iconURL([BUFFS[k].ic||'star','#ffe27a','#ffe27a'],true);
const jobIcon=k=>iconURL([JOBS[k].ic,'#ffd24a','#c9a24a'],true);

/* ---------- Character sheets: cell 24x30, 4 frames x 9 rows (dir d/u/s x anim idle/walk/attack) ---------- */
const JLOOK={
 initiate:{k:'tunic',c:'#d8c9a8',t:'#8f7b5a'},
 vanguard:{k:'armor',c:'#7c8ba3',t:'#c9a24a',hat:'helm',cape:'#b23a48'},
 warlord:{k:'armor',c:'#aab4c8',t:'#ffd24a',hat:'plume',cape:'#7a1f2b'},
 spellweaver:{k:'robe',c:'#4a63c9',t:'#ffe27a',hat:'wiz'},
 archmage:{k:'robe',c:'#7a3fc4',t:'#ffd24a',hat:'wiz',cape:'#3a1f7a'},
 ranger:{k:'tunic',c:'#3f8f5a',t:'#a67c4a',hat:'hood'},
 sharpshooter:{k:'tunic',c:'#2d6b45',t:'#e8d27a',hat:'feather',cape:'#7a5a2a'},
 cleric:{k:'cleric',c:'#f0ead6',t:'#d4a73a'},
 oracle:{k:'cleric',c:'#fff4c9',t:'#ffd24a',hat:'veil'},
 shade:{k:'hooded',c:'#2e2a3c',t:'#c04040',hat:'hood'},
 nightblade:{k:'hooded',c:'#1d1a28',t:'#8a4ad8',hat:'mask'},
 artisan:{k:'apron',c:'#9a6b3a',t:'#e8d9b0',hat:'goggles'},
 forgemaster:{k:'apron',c:'#6b4a2a',t:'#ff7a2a',hat:'smith'}
};
const HAIRC=['#5a3a1e','#c9822f','#e8e0c8','#2a2a34','#b23a48','#4aa3d8'];
function drawChar(g,sp,dir,anim,f){
 const L=sp.look,hair=sp.hc||'#5a3a1e',hs=sp.hs|0,skin=sp.skin||'#f2c9a0',wt=sp.wt||'fist',side=dir==='s',up=dir==='u',rad=d=>d*Math.PI/180;
 const c=L.c,t=L.t,dk='#3a3350';g.translate(0,1);
 const bob=anim==='w'?(f%2?-1:0):anim==='i'?((f>>1)&1?-1:0):(f===1?1:0);
 const sw=anim==='w'?[2,0,-2,0][f%4]:0;
 // cape behind
 if(L.cape&&!up){if(side)PX(g,L.cape,6,12+bob,3,11);else PX(g,L.cape,7,13+bob,10,11)}
 // legs
 const legc=L.k==='robe'||L.k==='cleric'?shade(c,-.3):dk;
 if(side){PX(g,legc,10+sw,21,2,5);PX(g,legc,13-sw,21,2,5);PX(g,'#2a2230',10+sw,26,3,1);PX(g,'#2a2230',13-sw,26,3,1)}
 else{const l=anim==='w'?[0,1,0,0][f%4]:0,r=anim==='w'?[0,0,0,1][f%4]:0;PX(g,legc,9,21,2,5-l);PX(g,legc,13,21,2,5-r);PX(g,'#2a2230',8,26-l,3,1);PX(g,'#2a2230',13,26-r,3,1)}
 const F=side?0:up?-Math.PI/2:Math.PI/2;
 const wa=anim==='a'?[rad(-135),F-rad(25),F+rad(45),rad(-80)][f%4]:rad(-80);
 const hx=side?15:17,hy=16+bob;
 const weapon=()=>{const co=Math.cos(wa),si=Math.sin(wa);
  if(wt==='sword'){line(g,'#e8eef2',hx+co*2,hy+si*2,hx+co*11,hy+si*11);line(g,'#aab4c4',hx+co*2-si,hy+si*2+co,hx+co*10-si,hy+si*10+co);line(g,'#c9a24a',hx-si*2,hy+co*2,hx+si*2,hy-co*2)}
  else if(wt==='dagger'){line(g,'#e8eef2',hx+co*1,hy+si*1,hx+co*6,hy+si*6);line(g,'#c9a24a',hx-si*1,hy+co*1,hx+si*1,hy-co*1)}
  else if(wt==='axe'){line(g,'#6b4a2a',hx-co*2,hy-si*2,hx+co*9,hy+si*9);const ex=hx+co*9,ey=hy+si*9;ell(g,'#c9d2da',ex-si*1,ey+co*1,3,3);PX(g,'#fff',ex,ey,1,1)}
  else if(wt==='mace'){line(g,'#6b4a2a',hx-co*2,hy-si*2,hx+co*8,hy+si*8);ell(g,'#ffd24a',hx+co*9,hy+si*9,2.5,2.5)}
  else if(wt==='staff'){const tx=hx+co*12,ty=hy+si*12;line(g,'#7a5230',hx-co*4,hy-si*4,tx,ty);ell(g,anim==='a'&&f===1?'#fff':'#ffd24a',tx,ty,anim==='a'&&f===1?3:2,anim==='a'&&f===1?3:2)}
  else if(wt==='bow'){const a0=F;let p0=null;for(let a=-60;a<=60;a+=20){const x=hx+Math.cos(a0+rad(a))*5,y=hy+Math.sin(a0+rad(a))*5;PX(g,'#8a5a2b',x,y,1,2);if(a===-60)p0=[x,y];if(a===60)line(g,'#eee',p0[0],p0[1],x,y)}
   if(anim==='a'&&(f===1||f===2))line(g,'#fff6c0',hx,hy,hx+Math.cos(a0)*(f===1?9:13),hy+Math.sin(a0)*(f===1?9:13))}};
 if(up)weapon();
 // body
 const bx=side?10:8,bw=side?5:8;
 PX(g,c,bx,12+bob,bw,9);PX(g,shade(c,.25),bx,12+bob,1,9);
 if(L.k==='armor'){PX(g,shade(c,.35),bx+2,13+bob,3,3);PX(g,t,bx,19+bob,bw,1);if(!side){PX(g,t,6,12+bob,3,2);PX(g,t,15,12+bob,3,2)}else PX(g,t,9,12+bob,3,2)}
 else if(L.k==='robe'||L.k==='cleric'){PX(g,c,side?9:7,20+bob,side?7:10,5);PX(g,t,side?9:7,24+bob,side?7:10,1);PX(g,t,bx,17+bob,bw,1);if(L.k==='cleric'&&!side)PX(g,t,11,12+bob,2,12)}
 else if(L.k==='hooded'){PX(g,t,bx,11+bob,bw,2);PX(g,shade(c,-.3),bx,19+bob,bw,2)}
 else if(L.k==='apron'){PX(g,t,side?11:9,15+bob,side?4:6,7);PX(g,shade(c,-.3),bx,12+bob,bw,1)}
 else{PX(g,t,bx,18+bob,bw,1);PX(g,shade(c,.4),bx+2,12+bob,Math.max(1,bw-4),1)}
 // arms
 if(side){PX(g,c,12,13+bob,3,3);PX(g,skin,14,15+bob,2,2)}
 else{PX(g,c,6,13+bob,2,5);PX(g,skin,6,18+bob,2,2);PX(g,c,16,13+bob,2,5);PX(g,skin,16,18+bob,2,2)}
 if(sp.sh&&!up){PX(g,'#a67c4a',side?10:4,15+bob,3,6);PX(g,'#d8c8a8',side?11:5,16+bob,1,4)}
 // head
 const hxp=side?8:7,hw=side?9:10;
 PX(g,skin,hxp,3+bob,hw,9);
 if(!up){ // eyes
  if(side){PX(g,'#fff',14,7+bob,2,2);PX(g,'#222',15,7+bob,1,2)}else{PX(g,'#fff',9,7+bob,2,2);PX(g,'#fff',13,7+bob,2,2);PX(g,'#222',10,7+bob,1,2);PX(g,'#222',14,7+bob,1,2)}
  PX(g,'#c0705a',side?15:11,10+bob,side?1:2,1)}
 // hair
 const hc=hair;
 PX(g,hc,hxp,2+bob,hw,up?10:3);
 if(hs===0){PX(g,hc,hxp-1,3+bob,1,5);PX(g,hc,hxp+hw,3+bob,1,5)}
 else if(hs===1){PX(g,hc,hxp-1,3+bob,2,10);PX(g,hc,hxp+hw-1,3+bob,2,10)}
 else if(hs===2){for(let i=0;i<5;i++)PX(g,hc,hxp+i*2,0+bob+(i%2),2,3)}
 else{PX(g,hc,hxp-1,3+bob,1,4);PX(g,hc,side?5:hxp+hw,3+bob,2,10)}
 // hats
 const hat=sp.hg?{straw:'straw',cap:'cap',wiz:'wiz',crown:'crown'}[sp.hg]:L.hat;
 const hy0=bob;
 if(hat==='helm'||hat==='plume'||hat==='cap'){PX(g,'#aab4c8',hxp-1,1+hy0,hw+2,4);PX(g,'#6a7488',hxp-1,5+hy0,1,4);PX(g,'#6a7488',hxp+hw,5+hy0,1,4);if(!up)PX(g,'#3a4254',hxp+1,5+hy0,hw-2,1);if(hat==='plume'){PX(g,'#d33',11,-1+hy0,2,3);PX(g,'#f55',12,-1+hy0,1,2)}}
 else if(hat==='wiz'){PX(g,c,hxp-2,3+hy0,hw+4,2);PX(g,c,hxp+1,0+hy0,hw-2,3);PX(g,c,hxp+3,-2+hy0,3,3);PX(g,t,hxp+1,2+hy0,hw-2,1)}
 else if(hat==='hood'){PX(g,c,hxp-1,1+hy0,hw+2,4);PX(g,c,hxp-1,4+hy0,2,8);PX(g,c,hxp+hw-1,4+hy0,2,8)}
 else if(hat==='feather'){PX(g,c,hxp-1,1+hy0,hw+2,4);line(g,'#e8d27a',hxp+hw,2+hy0,hxp+hw+3,-1+hy0)}
 else if(hat==='mask'){PX(g,'#8a4ad8',hxp,3+hy0,hw,1);if(!up)PX(g,'#1d1a28',hxp,9+hy0,hw,3);PX(g,'#1d1a28',hxp-1,2+hy0,hw+2,2)}
 else if(hat==='goggles'){PX(g,'#444',hxp,3+hy0,hw,2);if(!up){ell(g,'#8fd0ff',9.5,3.5+hy0,1.5,1.5);ell(g,'#8fd0ff',14.5,3.5+hy0,1.5,1.5)}}
 else if(hat==='smith'){PX(g,'#c0392b',hxp-1,2+hy0,hw+2,3);PX(g,'#c0392b',hxp+hw+1,3+hy0,2,3)}
 else if(hat==='veil'){PX(g,'#fff',hxp-1,1+hy0,hw+2,4);PX(g,'#fff',hxp-2,4+hy0,2,10);PX(g,'#fff',hxp+hw,4+hy0,2,10);PX(g,'#ffd24a',11,1+hy0,2,1)}
 else if(hat==='straw'){PX(g,'#e8d27a',hxp-3,3+hy0,hw+6,2);PX(g,'#d4b85a',hxp+1,0+hy0,hw-2,4)}
 else if(hat==='crown'){PX(g,'#ffd24a',hxp,1+hy0,hw,2);PX(g,'#ffd24a',hxp,0+hy0,1,1);PX(g,'#ffd24a',hxp+4,-1+hy0,2,2);PX(g,'#ffd24a',hxp+hw-1,0+hy0,1,1)}
 if(L.cape&&up)PX(g,L.cape,7,12+bob,10,13);
 if(!up)weapon();
}
const charCache={};
function charSheet(sp){const key=[sp.jobk||'x',sp.wt,sp.hs,sp.hc,sp.hg,sp.sh?1:0,sp.skin].join('|');
 return charCache[key]||(charCache[key]=mkSheet(4,9,24,30,(g,f,r)=>drawChar(g,sp,['d','u','s'][r/3|0],['i','w','a'][r%3],f)))}
function lookSpec(o){return{look:JLOOK[o.job]||JLOOK.initiate,jobk:o.job,wt:o.wt||'fist',hs:o.hs|0,hc:o.hc||HAIRC[0],hg:o.hg||null,sh:!!o.sh,skin:o.skin}}
const npcCache={};
function npcSheet(n){return npcCache[n.id]||(npcCache[n.id]=charSheet({look:{k:n.look.k,c:n.look.c,t:shade(n.look.c,.4)},jobk:'npc'+n.id,wt:'fist',hs:n.id==='quest'?1:0,hc:n.look.h,hg:null,sh:false}))}

/* ---------- Monster sheets ---------- */
const MFN={
 gloop(g,f){const sq=[0,1,2,1][f],rx=9+sq,ry=8-sq,cy=26-ry;poly(g,'#4da3ff',[[16,cy-ry-5],[13,cy-ry+1],[19,cy-ry+1]]);ell(g,'#2f7de0',16,cy,rx,ry);ell(g,'#4da3ff',16,cy-1,rx-1,ry-1.5);ell(g,'#bfe4ff',12,cy-ry+3,2,2);PX(g,'#0f2a4a',12,cy,2,3);PX(g,'#0f2a4a',18,cy,2,3)},
 sproutling(g,f){const b=[0,-1,0,-1][f],lf=[0,1,0,-1][f];ell(g,'#8a6a3a',16,21,7,6);ell(g,'#a8864a',16,20,6,5);line(g,'#4fbf4a',16,15+b,16,9+b);ell(g,'#4fbf4a',11,9+b+lf,4,2);ell(g,'#6fdf6a',21,9+b-lf,4,2);ell(g,'#6fdf6a',16,6+b,2,3);PX(g,'#222',13,19,2,2);PX(g,'#222',18,19,2,2);PX(g,'#6b4a2a',12,26,3,2);PX(g,'#6b4a2a',18,26,3,2)},
 burrowkin(g,f){const h=[0,-3,-5,-2][f];g.translate(0,h);ell(g,'#c9a27a',14,20,8,6);ell(g,'#e8d4b0',14,23,5,3);ell(g,'#c9a27a',22,15,5,5);PX(g,'#c9a27a',20,4,2,8);PX(g,'#e8a0a0',20,5,1,6);PX(g,'#c9a27a',24,5+(f&1),2,7);PX(g,'#ff4a6a',24,14,2,2);PX(g,'#222',27,17,1,1);ell(g,'#fff',6,19,2,2);PX(g,'#a8825a',16,25,3,3);PX(g,'#a8825a',8,26,3,2)},
 waspling(g,f){const b=[0,-1,-2,-1][f],w=f%2;ell(g,w?'#bfe4ff':'#d8f0ff',12,10+b-w*2,6,3);ell(g,w?'#d8f0ff':'#bfe4ff',20,10+b-w*2,6,3);ell(g,'#f2c94c',16,17+b,7,5);for(const x of[13,17,21])PX(g,'#222',x-2,13+b,2,9);ell(g,'#f2c94c',9,17+b,3,3);poly(g,'#222',[[22,17+b],[28,18+b],[22,20+b]]);PX(g,'#ff3b30',11,16+b,2,2);PX(g,'#222',9,22+b,1,3);PX(g,'#222',14,22+b,1,3)},
 duskwolf(g,f){const c='#4b4660',d='#2d2a40';for(let i=0;i<4;i++){const x=[8,12,19,23][i],l=((i+f)&1)?2:0;PX(g,d,x,21,2,6-l)}ell(g,c,15,19,10,5);ell(g,'#6a6488',15,16,9,2);ell(g,c,25,15,5,4);poly(g,d,[[22,11],[24,6],[26,11]]);poly(g,d,[[26,11],[29,7],[29,12]]);PX(g,'#ffd84d',26,14,2,2);PX(g,'#fff',29,19,1,2);PX(g,'#222',30,16,2,2);const w=[0,1,2,1][f];poly(g,c,[[6,16],[1,12+w],[2,17],[6,19]])},
 cavebat(g,f){const w=[-6,-1,5,-1][f];ell(g,'#3b2f55',16,16,4,5);poly(g,'#5a4a7a',[[12,14],[2,8+w],[5,16],[3,20],[12,19]]);poly(g,'#5a4a7a',[[20,14],[30,8+w],[27,16],[29,20],[20,19]]);poly(g,'#2a2040',[[12,15],[5,12+w],[7,17]]);poly(g,'#2a2040',[[20,15],[27,12+w],[25,17]]);PX(g,'#ff3b30',14,14,2,2);PX(g,'#ff3b30',17,14,2,2);PX(g,'#fff',15,19,1,2);PX(g,'#fff',17,19,1,2);PX(g,'#3b2f55',13,10,2,3);PX(g,'#3b2f55',18,10,2,3)},
 sporecap(g,f){const b=[0,-1,0,-1][f];PX(g,'#efe4c8',12,16+b,8,9);PX(g,'#d4c8a8',12,22+b,8,3);ell(g,'#d9534f',16,13+b,10,7);ell(g,'#b83a38',16,16+b,10,3);for(const[x,y]of[[11,11],[17,9],[21,13],[15,14]])ell(g,'#fff',x,y+b,1.5,1.5);PX(g,'#222',13,19+b,2,2);PX(g,'#222',18,19+b,2,2);g.fillStyle='#c98fe0';for(let i=0;i<4;i++)dot(g,6+i*7+(f%2),4+((f*3+i*5)%8),1);PX(g,'#a8864a',12,25,3,2);PX(g,'#a8864a',18,25,3,2)},
 mossling(g,f){const b=[0,-1,0,-1][f];ell(g,'#7b7f86',16,19+b,9,8);ell(g,'#9a9ea6',14,16+b,5,3);ell(g,'#4f8f3a',20,13+b,5,3);ell(g,'#4f8f3a',10,24+b,4,2);ell(g,'#6fb04a',18,12+b,2,1);PX(g,'#8aff8a',12,19+b,3,2);PX(g,'#8aff8a',18,19+b,3,2);PX(g,'#6a6e76',5,19+b,3,6);PX(g,'#6a6e76',24,19+b,3,6);PX(g,'#555',10,26,4,2);PX(g,'#555',18,26,4,2)},
 pikeman(g,f){const b=[0,-1,0,-1][f],sw=[0,2,0,2][f],w='#e0dccb';PX(g,w,13,23,2,5-(f===1?1:0));PX(g,w,17,23,2,5-(f===3?1:0));PX(g,'#8a8e98',12,13+b,8,9);PX(g,'#6a6e78',12,19+b,8,3);ell(g,w,16,8+b,5,5);PX(g,'#8a5a3a',11,3+b,10,3);PX(g,'#222',13,8+b,2,2);PX(g,'#ff9a2a',14,8+b,1,1);PX(g,'#222',17,8+b,2,2);PX(g,'#ff9a2a',17,8+b,1,1);PX(g,w,13,12+b,6,2);line(g,'#6b4a2a',25,26,27,2+sw);poly(g,'#cfd6dc',[[26,0+sw],[29,6+sw],[25,6+sw]]);PX(g,'#a67c4a',3,14+b,5,8);PX(g,'#d8c8a8',4,15+b,3,1);PX(g,w,8,14+b,4,2);PX(g,w,20,14+b,5,2)},
 ghoul(g,f){const b=[0,-1,0,-1][f],sw=[0,1,0,-1][f];PX(g,'#5a6a5a',12,23,3,5);PX(g,'#5a6a5a',17,23,3,5);PX(g,'#6f826f',10,13+b,12,11);PX(g,'#4a5a4a',10,21+b,12,3);ell(g,'#8aa08a',16,9+b,5,5);PX(g,'#ff3b30',13,8+b,2,2);PX(g,'#ff3b30',17,8+b,2,2);PX(g,'#222',14,12+b,5,2);PX(g,'#fff',14,12+b,1,1);PX(g,'#fff',17,12+b,1,1);PX(g,'#6f826f',4,14+b+sw,6,3);PX(g,'#6f826f',3,17+b+sw,3,8);PX(g,'#6f826f',22,14+b-sw,6,3);PX(g,'#6f826f',26,17+b-sw,3,8);for(const x of[3,5])PX(g,'#e8e4d8',x,25+b+sw,1,3);for(const x of[26,28])PX(g,'#e8e4d8',x,25+b-sw,1,3);PX(g,'#3a3a2a',10,15+b,12,2)},
 hollowking(g,f){const b=[0,-1,0,-1][f],w='#e8e0c8';g.scale(2,2);
  // drawn on 32 grid scaled 2x
  poly(g,'#8a1f2b',[[8,13+b],[3,29],[29,29],[24,13+b]]);PX(g,w,12,24,3,6-(f===1?1:0));PX(g,w,18,24,3,6-(f===3?1:0));PX(g,'#3a3350',11,14+b,10,10);for(let k=0;k<4;k++)PX(g,w,12,15+k*2+b,8,1);PX(g,w,15,14+b,2,10);
  ell(g,w,16,8+b,5,5);PX(g,w,13,12+b,6,2);PX(g,'#111',13,7+b,2,3);PX(g,'#6aff9a',13,8+b,2,1);PX(g,'#111',17,7+b,2,3);PX(g,'#6aff9a',17,8+b,2,1);
  PX(g,'#ffd24a',11,1+b,10,3);for(const x of[11,14,17,20])PX(g,'#ffd24a',x,0+b,2,2);PX(g,'#d33',15,2+b,2,1);
  PX(g,w,6,15+b,5,2);PX(g,w,21,15+b,5,2);const sw=[0,2,0,2][f];line(g,'#cfd6dc',27,18+b,27,6+sw);line(g,'#9aa0a8',28,18+b,28,6+sw);PX(g,'#c9a24a',25,18+b,5,1)},
 cinderimp(g,f){const b=[0,-1,-2,-1][f],w=[0,2,0,-2][f];poly(g,'#a82a1a',[[12,16+b],[3,10+b+w],[7,19+b],[12,20+b]]);poly(g,'#a82a1a',[[20,16+b],[29,10+b+w],[25,19+b],[20,20+b]]);ell(g,'#d9442a',16,19+b,5,6);ell(g,'#d9442a',16,11+b,5,5);poly(g,'#f2e0b0',[[12,8+b],[11,2+b],[14,7+b]]);poly(g,'#f2e0b0',[[20,8+b],[21,2+b],[18,7+b]]);PX(g,'#ffe04a',13,11+b,2,2);PX(g,'#ffe04a',18,11+b,2,2);PX(g,'#222',15,14+b,3,1);line(g,'#a82a1a',21,23+b,27,26+b);poly(g,'#ff7a2a',[[27,24+b],[30,26+b],[27,28+b]]);ell(g,f%2?'#ffd24a':'#ff7a2a',7,21+b,2,2)},
 magmaslug(g,f){const b=[0,-1,0,-1][f],s=[0,1,2,1][f];ell(g,'#5a1a0a',16,26,13,2);ell(g,'#a83a1a',15,21,12,6+(s&1));ell(g,'#c9501f',14,19,10,3);ell(g,'#a83a1a',24,15,4,6);for(const[x,y]of[[8,20],[13,23],[18,19],[21,23]])PX(g,f%2?'#ffd24a':'#ff9a2a',x,y,3,1);line(g,'#a83a1a',22,10,21,5+b);line(g,'#a83a1a',26,10,27,5+b);PX(g,'#ffe04a',20,4+b,3,3);PX(g,'#ffe04a',26,4+b,3,3);PX(g,'#222',21,5+b,1,1);PX(g,'#222',27,5+b,1,1)},
 scorpion(g,f){const l=[0,1,0,1][f];for(let i=0;i<4;i++){const x=9+i*4,o=((i+f)&1)?1:0;line(g,'#6a2a8a',x,21,x-2+(i-1.5),26+o);line(g,'#6a2a8a',x+1,21,x+1+(i-1.5),26-o+1)}ell(g,'#8a3fb0',14,20,8,4);ell(g,'#a85fd0',13,18,6,2);ell(g,'#8a3fb0',23,19,4,3);PX(g,'#ffd24a',24,18,2,2);for(const[x,y]of[[4,16],[3,12],[4,8],[8,5+l]])ell(g,'#8a3fb0',x,y,2.5,2.5);poly(g,'#e8d0ff',[[9,3+l],[13,6+l],[9,8+l]]);poly(g,'#6a2a8a',[[27,18],[31,15],[31,21],[28,22]]);PX(g,'#6a2a8a',27,14,3,3)},
 ashwraith(g,f){const w=[0,1,2,1][f],b=[0,-1,0,-1][f];poly(g,'#6a5a8a',[[10,6+b],[22,6+b],[26,22],[22,27+w],[19,23],[16,28],[13,23],[10,27-w],[6,22]]);poly(g,'#8a7aaa',[[12,8+b],[20,8+b],[22,16],[10,16]]);ell(g,'#15101f',16,10+b,5,5);PX(g,'#b9ffe8',13,9+b,2,3);PX(g,'#b9ffe8',18,9+b,2,3);PX(g,'#15101f',15,14+b,3,3);poly(g,'#6a5a8a',[[8,14],[2,19+w],[7,20]]);poly(g,'#6a5a8a',[[24,14],[30,19-w],[25,20]])},
 infernalwyrm(g,f){const fl=[-6,0,6,0][f],b=[0,-1,0,-1][f];g.scale(2,2);
  poly(g,'#2a1a1a',[[8,16],[1,26],[4,20],[1,15+fl/3],[7,15]]);poly(g,'#ff7a2a',[[1,15+fl/3],[0,12+fl/3],[4,14]]);
  poly(g,'#4a1a14',[[10,14+b],[6,3-fl*.6],[14,10],[17,1-fl*.6],[20,10],[26,5-fl*.6],[24,14]]);
  PX(g,'#2a1a1a',9,24,4,6);PX(g,'#2a1a1a',19,24,4,6);PX(g,'#e8d9a0',8,29,6,2);PX(g,'#e8d9a0',18,29,6,2);
  ell(g,'#6a2a1a',15,20+b,10,6);ell(g,'#ffb04a',17,23+b,6,3);for(let i=0;i<5;i++)poly(g,'#ff7a2a',[[7+i*4,14+b],[8+i*4,10+b+(f&1)],[9+i*4,14+b]]);
  poly(g,'#6a2a1a',[[22,17+b],[27,9+b],[31,12+b],[27,20+b]]);ell(g,'#6a2a1a',28,9+b,3,3);poly(g,'#e8d9a0',[[26,6+b],[24,1+b],[28,5+b]]);poly(g,'#e8d9a0',[[29,6+b],[30,1+b],[31,6+b]]);PX(g,'#ffe04a',28,8+b,2,1);PX(g,f%2?'#ffd24a':'#ff7a2a',31,10+b,1,2)}
};
const MSH={};for(const k in MFN){const big=k==='hollowking'||k==='infernalwyrm';MSH[k]={cw:big?64:32,cv:mkSheet(4,1,big?64:32,big?64:32,(g,i)=>{MFN[k](g,i)})}}
const MSZ={gloop:44,sproutling:44,burrowkin:48,waspling:48,duskwolf:60,cavebat:56,sporecap:52,mossling:58,pikeman:62,ghoul:60,hollowking:150,cinderimp:56,magmaslug:64,scorpion:64,ashwraith:62,infernalwyrm:190};

/* ---------- Effects (8-ish frames x 32px) ---------- */
const FXN={};
function mkFx(name,n,fn,add){const R=rng(name.length*7919+n*31);const P=[];for(let i=0;i<40;i++)P.push({a:R()*6.283,s:.4+R()*.6,k:R(),j:R()});
 FXN[name]={cv:mkSheet(n,1,32,32,(g,f)=>{fn(g,n>1?f/(n-1):0,P,f);g.globalAlpha=1},false),n,add:!!add}}
const fade=(t,s)=>t>s?Math.max(0,(1-t)/(1-s)):1;
const ringPts=(g,cx,cy,r,col,a,n,sx,sy)=>{g.fillStyle=col;g.globalAlpha=a;n=n||Math.max(24,r*5);for(let i=0;i<n;i++){const an=i/n*6.283;dot(g,cx+Math.cos(an)*r*(sx||1),cy+Math.sin(an)*r*(sy||1))}g.globalAlpha=1};
function diamond(g,x,y,r,col,a){g.fillStyle=col;g.globalAlpha=a;for(let j=-r;j<=r;j++)for(let i=-(r-Math.abs(j));i<=r-Math.abs(j);i++)g.fillRect(Math.round(x+i),Math.round(y+j),1,1);g.globalAlpha=1}
function col(g,x,y,h,w,c,a){g.fillStyle=c;g.globalAlpha=a;g.fillRect(Math.round(x-w/2),Math.round(y-h),w,h);g.globalAlpha=1}
mkFx('heal',8,(g,t,P)=>{const a=fade(t,.6);ringPts(g,16,24,5+t*7,'#6dffa8',a*.8,0,1,.4);for(const p of P.slice(0,8)){const x=16+Math.cos(p.a)*p.s*9,y=26-t*(12+p.k*12);g.globalAlpha=a;g.fillStyle=p.k>.5?'#d8ffe8':'#4ee58a';g.fillRect(Math.round(x),Math.round(y-1),1,3);g.fillRect(Math.round(x-1),Math.round(y),3,1)}},true);
mkFx('impact',6,(g,t,P)=>{const a=fade(t,.4);diamond(g,16,16,Math.round(2+t*7),'#fff',a*.5);g.globalAlpha=a;for(let i=0;i<8;i++){const p=P[i],r1=t*6,r2=t*11+3;line(g,i%2?'#fff':'#ffd24a',16+Math.cos(p.a)*r1,16+Math.sin(p.a)*r1,16+Math.cos(p.a)*r2,16+Math.sin(p.a)*r2)}diamond(g,16,16,Math.max(0,3-Math.round(t*4)),'#fff',1)},true);
mkFx('ring',7,(g,t)=>{const a=fade(t,.4);ringPts(g,16,16,3+t*12,'#ff5a5a',a);ringPts(g,16,16,2+t*9,'#ffd0d0',a*.7)},true);
mkFx('shock',8,(g,t,P)=>{const a=fade(t,.5);ringPts(g,16,18,3+t*13,'#ff9a2a',a,0,1,.65);ringPts(g,16,18,1+t*9,'#ffe27a',a*.8,0,1,.65);g.fillStyle='#6a4a3a';for(const p of P.slice(0,10)){g.globalAlpha=a;dot(g,16+Math.cos(p.a)*p.s*t*14,18+Math.sin(p.a)*p.s*t*9-Math.sin(t*3.1)*5*p.k,2)}},true);
mkFx('sweep',7,(g,t)=>{const a=fade(t,.55);for(let i=0;i<40;i++){const an=t*7-i*.07,r=11+(i<6?1:0);g.globalAlpha=a*(1-i/42);g.fillStyle=i<4?'#fff':'#bfe0ff';dot(g,16+Math.cos(an)*r,16+Math.sin(an)*r*.8,i<10?2:1)}},true);
mkFx('buff',8,(g,t,P)=>{const a=fade(t,.6);ringPts(g,16,25,6,'#ffe27a',a*.8,0,1,.35);for(let i=0;i<4;i++){const y=26-((t*1.4+i*.25)%1)*22;g.globalAlpha=a*(1-((t*1.4+i*.25)%1)*.7);g.fillStyle='#ffe27a';for(let k=0;k<4;k++)g.fillRect(12+k,Math.round(y-k),1,1),g.fillRect(19-k,Math.round(y-k),1,1)}},true);
mkFx('bolt_fire',8,(g,t,P)=>{const a=fade(t,.6),h=Math.min(1,t*2.2)*24;g.globalAlpha=a;for(let y=0;y<h;y++){const w=Math.round(4+Math.sin(y*.6+t*9)*1.5-y/h*2);g.fillStyle=y<h*.3?'#fff2a0':y<h*.65?'#ffb02e':'#e8501a';g.fillRect(16-w,Math.round(28-y),w*2,1)}ringPts(g,16,28,5+t*4,'#ff7a2a',a*.7,0,1,.4)},true);
mkFx('bolt_ice',8,(g,t,P)=>{const a=fade(t,.65),u=Math.min(1,t*2.2);g.globalAlpha=a;for(let i=0;i<5;i++){const x=7+i*4.5,h=(8+(i%3)*5)*u;poly(g,i%2?'#dff6ff':'#8fe0ff',[[x-2,28],[x,28-h],[x+2,28]])}ringPts(g,16,28,5+t*5,'#bdf4ff',a*.7,0,1,.4);g.fillStyle='#fff';for(const p of P.slice(0,8))dot(g,16+Math.cos(p.a)*p.s*10,22-Math.sin(p.a*2)*8*t)},true);
mkFx('bolt_wind',7,(g,t,P)=>{const a=fade(t,.5);g.globalAlpha=a;let x=16;for(let y=0;y<30;y++){x+=Math.round(Math.sin(y*1.7+t*20)*1.2);g.fillStyle=y%7<2?'#fff':'#9bff9b';g.fillRect(x,y,2,1);g.fillStyle='#d8ffd8';g.fillRect(x+2,y,1,1)}diamond(g,16,28,Math.round(2+t*5),'#9bff9b',a*.6)},true);
mkFx('bolt_holy',8,(g,t,P)=>{const a=fade(t,.6),w=Math.round(3+Math.sin(t*3.14)*4);g.globalAlpha=a*.55;g.fillStyle='#ffe27a';g.fillRect(16-w,0,w*2,29);g.globalAlpha=a;g.fillStyle='#fff';g.fillRect(16-Math.max(1,w>>1),0,Math.max(2,w),29);ringPts(g,16,28,4+t*7,'#ffe27a',a,0,1,.35);for(const p of P.slice(0,6)){g.fillStyle='#fff';dot(g,16+Math.cos(p.a)*8,26-((t*1.5+p.k)%1)*24)}},true);
mkFx('burst',7,(g,t,P)=>{const a=fade(t,.5);const r=2+t*11;for(let y=-14;y<14;y++)for(let x=-14;x<14;x++){const d=Math.hypot(x+.5,y+.5);if(d>r*(.85+.3*hsh(x,y,Math.floor(t*7))))continue;g.globalAlpha=a*(d>r*.7?.6:1);g.fillStyle=d<r*.4?'#fff':d<r*.75?'#d8b8ff':'#8a5cff';g.fillRect(16+x,16+y,1,1)}},true);
mkFx('meteor',10,(g,t,P)=>{if(t<.3){const u=t/.3,x=16-(1-u)*18,y=16-(1-u)*18;g.fillStyle='#ff5a1f';for(let i=1;i<9;i++){g.globalAlpha=(1-i/9)*.8;dot(g,x-i*1.2,y-i*1.2,3-(i>4?1:0))}g.globalAlpha=1;ell(g,'#4a2a2a',x,y,4,4);ell(g,'#ff9a2a',x+1,y+1,2,2);return}
 const e=(t-.3)/.7,a=Math.max(0,1-e*e*.9);for(let y=-16;y<16;y++)for(let x=-16;x<16;x++){const d=Math.hypot(x+.5,y+.5),lim=(3+e*13)*(.8+.35*hsh(x,y,Math.floor(e*8)));if(d>lim)continue;const q=d/lim;g.globalAlpha=a*(q>.8?.7:1);g.fillStyle=q<.3?'#fff1a0':q<.6?'#ff8a1f':q<.85?'#c8301a':'#4a1008';g.fillRect(16+x,16+y,1,1)}
 ringPts(g,16,16,e*15,'#ffd0a0',a*.8,70,1,.8);g.fillStyle='#4a2a2a';for(const p of P.slice(0,12)){g.globalAlpha=a;dot(g,16+Math.cos(p.a)*p.s*e*14,16+Math.sin(p.a)*p.s*e*14-Math.sin(e*3.1)*8*p.k,2)}},true);
mkFx('thunder',8,(g,t,P)=>{const a=fade(t,.55);g.globalAlpha=a;for(let k=0;k<3;k++){let x=7+k*9+(k%2)*2;for(let y=0;y<26;y++){x+=Math.round(Math.sin(y*1.3+k*3+t*18)*1.1);g.fillStyle=y%6<2?'#fff':'#a8ffb0';g.fillRect(x,y,1,1);g.fillRect(x+1,y,1,1)}diamond(g,x,27,Math.round(1+t*4),'#a8ffb0',a*.7)}},true);
mkFx('blizzard',10,(g,t,P)=>{const a=fade(t,.7);ringPts(g,16,16,13,'#9fe8ff',a*.4,70);g.fillStyle='#fff';for(const p of P.slice(0,28)){const an=p.a+t*5*(p.k+.5),r=p.s*13;g.globalAlpha=a;dot(g,16+Math.cos(an)*r,16+Math.sin(an)*r*.8-((t*3+p.j)%1)*6+3,p.k>.7?2:1)}for(let i=0;i<4;i++){const an=i*1.57+t*2;diamond(g,16+Math.cos(an)*8,16+Math.sin(an)*6,2,'#bdf4ff',a)}},true);
mkFx('arrow_hit',6,(g,t,P)=>{const a=fade(t,.45);g.globalAlpha=a;line(g,'#fff',3,3,16-t*0,16);line(g,'#d8c488',2,1,13,13);diamond(g,16,16,Math.round(2+t*5),'#fff6c0',a*.7);for(let i=0;i<6;i++){const p=P[i];line(g,'#ffe9a0',16+Math.cos(p.a)*t*3,16+Math.sin(p.a)*t*3,16+Math.cos(p.a)*(t*9+3),16+Math.sin(p.a)*(t*9+3))}},true);
mkFx('rain',10,(g,t,P)=>{const a=fade(t,.8);ringPts(g,16,18,13,'#c8ff9a',a*.35,60,1,.85);for(const p of P.slice(0,22)){const px=16+Math.cos(p.a)*p.s*11,gy=18+Math.sin(p.a)*p.s*9,ph=(t*1.7+p.k)%1,y=gy-22+ph*22;g.globalAlpha=a;line(g,'#e8d8a0',px-1,y-5,px,y);PX(g,'#fff',px,y,1,1);if(ph>.85){g.fillStyle='#fff6c0';dot(g,px-1,gy);dot(g,px+1,gy)}}},false);
mkFx('falcon',8,(g,t,P)=>{const a=fade(t,.7),x=3+t*26,y=4+Math.sin(t*3.14)*-3+t*14;g.globalAlpha=a;poly(g,'#6a4a2a',[[x,y],[x-6,y-5],[x-3,y],[x-6,y+4]]);poly(g,'#c9a27a',[[x,y],[x+4,y-1],[x+2,y+2]]);PX(g,'#fff',x+2,y-1,1,1);for(let i=1;i<8;i++){g.globalAlpha=a*(1-i/8)*.6;dot(g,x-6-i*2,y-i*1.2,2)}if(t>.7)diamond(g,29,18,Math.round((t-.7)*14),'#fff',a)},true);
mkFx('rune',8,(g,t,P)=>{ringPts(g,16,18,12,'#ffe27a',.9,80,1,.55);ringPts(g,16,18,9,'#fff4c0',.7,60,1,.55);for(let i=0;i<6;i++){const an=i*1.047+t*6.283;diamond(g,16+Math.cos(an)*10.5,18+Math.sin(an)*5.8,1,'#fff',1)}for(let i=0;i<5;i++){const y=22-((t+i*.2)%1)*14;g.fillStyle='#b8ffd0';g.fillRect(10+i*3,Math.round(y),1,3)}},true);
mkFx('holy',8,(g,t,P)=>{const a=fade(t,.55);for(let i=0;i<10;i++){const an=i*.628+t*.8,r1=t*6,r2=t*13+3;g.globalAlpha=a;line(g,i%2?'#fff':'#ffe27a',16+Math.cos(an)*r1,16+Math.sin(an)*r1,16+Math.cos(an)*r2,16+Math.sin(an)*r2)}ringPts(g,16,16,2+t*12,'#ffe27a',a,0);diamond(g,16,16,Math.round(4-t*3),'#fff',a)},true);
mkFx('poison',8,(g,t,P)=>{const a=fade(t,.6);for(const p of P.slice(0,10)){const r=2+((t*1.2+p.k)%1)*3,x=16+Math.cos(p.a)*p.s*8,y=20+Math.sin(p.a)*p.s*5-((t*1.2+p.k)%1)*10;g.globalAlpha=a*.8;ell(g,p.k>.5?'#b265e0':'#7a3fa0',x,y,r,r);g.globalAlpha=a;dot(g,x-1,y-1,1)}},false);
mkFx('puff',6,(g,t,P)=>{const a=1-t;for(const p of P.slice(0,6)){g.globalAlpha=a*.85;ell(g,p.k>.5?'#d2d6dc':'#a8aeb8',16+Math.cos(p.a)*t*9*p.s,18+Math.sin(p.a)*t*6*p.s-t*4,2+t*5*p.s,2+t*4*p.s)}g.fillStyle='#ffe27a';g.globalAlpha=a;for(const p of P.slice(6,12))dot(g,16+Math.cos(p.a)*t*13,16+Math.sin(p.a)*t*13-4*t,2)},false);
mkFx('hit',5,(g,t,P)=>{const a=fade(t,.4);g.globalAlpha=a;if(t<.3){g.fillStyle='#fff';g.fillRect(14,14,4,4)}for(let i=0;i<7;i++){const p=P[i],r1=t*5,r2=t*9+3;line(g,i%2?'#fff':'#ffd24a',16+Math.cos(p.a)*r1,16+Math.sin(p.a)*r1,16+Math.cos(p.a)*r2,16+Math.sin(p.a)*r2)}},true);
mkFx('levelup',10,(g,t,P)=>{const a=fade(t,.7),h=26*Math.min(1,t*3),w=Math.max(1,8*Math.sin(Math.min(1,t*1.05)*Math.PI)*.9);col(g,16,30,h,w*2,'#ffe27a',a*.4);col(g,16,30,h,w*2/3,'#fff',a*.7);ringPts(g,16,28,4+t*9,'#ffe27a',a,0,1,.35);for(const p of P.slice(0,14)){g.fillStyle=p.j>.5?'#fff':'#ffd24a';g.globalAlpha=a;dot(g,16+Math.cos(p.a)*p.s*7,28-((t*1.3+p.k)%1)*26,p.j>.7?2:1)}},true);
mkFx('warp',8,(g,t,P,f)=>{for(let i=0;i<4;i++){const r=3+i*3;ringPts(g,16,18,r,i%2?'#bfe4ff':'#7a5cff',.9,0,1,.7)}for(let k=0;k<3;k++){const y=24-((t+k/3)%1)*20;g.fillStyle='#fff';g.fillRect(12+k*4,Math.round(y),1,4)}},true);
mkFx('stun',4,(g,t,P,f)=>{for(let i=0;i<3;i++){const an=f*1.57+i*2.09;g.fillStyle='#ffd84d';diamond(g,16+Math.cos(an)*8,10+Math.sin(an)*3,1,'#ffd84d',1)}},false);
mkFx('orb',4,(g,t,P,f)=>{const r=3+(f%2);for(let i=1;i<14;i++){g.globalAlpha=(1-i/14)*.7;g.fillStyle=i<5?'#b8a6ff':'#6a4cff';dot(g,20-i*1.4,16+Math.sin(i*.9+f)*1.2,Math.max(1,r-i*.35))}g.globalAlpha=.45;ell(g,'#7a5cff',20,16,r+2,r+2);g.globalAlpha=1;ell(g,'#c9b8ff',20,16,r,r);ell(g,'#fff',20,16,r-2,r-2)},true);
mkFx('arrow',2,(g)=>{line(g,'#d8c488',5,16,24,16);PX(g,'#fff',24,15,1,3);PX(g,'#fff',25,16,2,1);PX(g,'#6fcf7a',5,14,4,1);PX(g,'#6fcf7a',5,18,4,1);PX(g,'#6fcf7a',7,15,2,1);PX(g,'#6fcf7a',7,17,2,1)},false);

/* ---------- Map tiles ---------- */
function bakeMap(def,tiles,W,H){
 const map=document.createElement('canvas');map.width=W*TS;map.height=H*TS;const g=map.getContext('2d'),mini=document.createElement('canvas');mini.width=mini.height=150;const m=mini.getContext('2d');
 const R2=rng(def.seed*7+1),th=def.theme;
 const P={town:{a:'#b5a98f',b:'#a89c82',wall:'#6e6a78',liq:'#4aa0e0',mc:'#b5a98f'},field:{a:'#5a9a3e',b:'#4f8f3a',wall:'#7a7a80',liq:'#3d7fd0',mc:'#4f8f3a'},cave:{a:'#2c2838',b:'#27233a',wall:'#4d4860',liq:'#1d3a6a',mc:'#2c2838'},waste:{a:'#6a5240',b:'#5e4838',wall:'#3a2f2a',liq:'#d84315',mc:'#6a5240'}}[th];
 const T=(x,y)=>x<0||y<0||x>=W||y>=H?3:tiles[y*W+x];
 for(let ty=0;ty<H;ty++)for(let tx=0;tx<W;tx++){const t=T(tx,ty),x=tx*TS,y=ty*TS,r=R2();
  g.fillStyle=((tx+ty)&1)?P.a:P.b;g.fillRect(x,y,TS,TS);g.fillStyle='rgba(0,0,0,'+(r*.09)+')';g.fillRect(x,y,TS,TS);
  if(th==='town'){g.strokeStyle='rgba(0,0,0,.14)';g.strokeRect(x+.5,y+.5,TS-1,TS-1);g.beginPath();g.moveTo(x+16,y);g.lineTo(x+16,y+TS);g.stroke()}
  else if(th==='field'&&t===0){if(r>.8){g.strokeStyle='rgba(20,70,20,.5)';g.beginPath();g.moveTo(x+8,y+22);g.lineTo(x+10,y+14);g.moveTo(x+14,y+22);g.lineTo(x+13,y+12);g.moveTo(x+20,y+22);g.lineTo(x+22,y+15);g.stroke()}if(r<.05){g.fillStyle=['#ffd24a','#fff','#ff8aa8'][(r*100)|0%3];g.fillRect(x+10,y+12,3,3);g.fillStyle='#fff';g.fillRect(x+11,y+11,1,1)}}
  else if(th==='cave'&&t===0&&r>.93){g.fillStyle='#6ab0ff';g.fillRect(x+12,y+14,2,5);g.fillStyle='#bfe4ff';g.fillRect(x+12,y+14,1,2)}
  else if(th==='waste'&&t===0&&r>.85){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+6+(r*10|0),y+8+(r*7|0),5,2)}
  if(t===1){if(th==='field'||th==='town'){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+16,y+27,11,4,0,0,7);g.fill();g.fillStyle='#5a3a1e';g.fillRect(x+14,y+18,5,10);for(const[ox,oy,rr,cc]of[[16,10,12,'#2a7a34'],[11,15,8,'#2f8a3a'],[21,15,8,'#2f8a3a'],[14,8,5,'#4fb050']]){g.fillStyle=cc;g.beginPath();g.arc(x+ox,y+oy,rr,0,7);g.fill()}}
   else if(th==='cave'){g.fillStyle='#5a5470';g.beginPath();g.moveTo(x+6,y+30);g.lineTo(x+12,y+6);g.lineTo(x+18,y+30);g.fill();g.beginPath();g.moveTo(x+14,y+30);g.lineTo(x+22,y+12);g.lineTo(x+28,y+30);g.fill();g.fillStyle='#7a7490';g.fillRect(x+11,y+8,2,10)}
   else{g.strokeStyle='#2a1f1a';g.lineWidth=3;g.beginPath();g.moveTo(x+16,y+30);g.lineTo(x+16,y+10);g.moveTo(x+16,y+20);g.lineTo(x+8,y+12);g.moveTo(x+16,y+16);g.lineTo(x+24,y+8);g.stroke();g.lineWidth=1}}
  else if(t===2){const lava=th==='waste';g.fillStyle=P.liq;g.fillRect(x,y,TS,TS);g.globalAlpha=.5;g.fillStyle=lava?'#ffb02e':th==='cave'?'#3a6aaa':'#8fc4ff';g.fillRect(x+4,y+8+(r*8|0),12,2);g.fillRect(x+16,y+20,10,2);g.globalAlpha=1;
   if(T(tx,ty-1)!==2){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,y,TS,3)}}
  else if(t===3){g.fillStyle=P.wall;g.fillRect(x,y,TS,TS);if(th==='town'){g.strokeStyle='rgba(0,0,0,.3)';for(let i=0;i<TS;i+=8){g.beginPath();g.moveTo(x,y+i);g.lineTo(x+TS,y+i);g.stroke();g.beginPath();g.moveTo(x+((i/8)%2?8:0)+8,y+i);g.lineTo(x+((i/8)%2?8:0)+8,y+i+8);g.stroke()}}
   else{g.fillStyle=shade(P.wall,.2);if(T(tx,ty+1)!==3)g.fillRect(x,y,TS,TS-8);else g.fillRect(x,y,TS,TS);g.fillStyle='rgba(0,0,0,.28)';if(T(tx,ty+1)!==3)g.fillRect(x,y+TS-8,TS,8);g.fillStyle=shade(P.wall,.38);g.fillRect(x+4,y+4,6,3)}}
  else if(t===4){const hv=(tx*7+ty*13)%3,roof=['#b23a48','#3d6fb0','#c9822f'][hv];const top=T(tx,ty-1)!==4;g.fillStyle='#8d5a3b';g.fillRect(x,y,TS,TS);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x,y+TS-3,TS,3);
   if(top){g.fillStyle=roof;g.fillRect(x,y,TS,TS);g.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<TS;i+=8)g.fillRect(x,y+i,TS,2)}else{if(tx%3===1){g.fillStyle='#3a2414';g.fillRect(x+9,y+8,14,24)}else{g.fillStyle='#ffe9a8';g.fillRect(x+8,y+8,16,12);g.fillStyle='#8d5a3b';g.fillRect(x+15,y+8,2,12)}}}
  m.fillStyle=t===1?'#2a7a34':t===2?P.liq:t===3?P.wall:t===4?'#b23a48':P.mc;if(th==='cave'&&t===1)m.fillStyle=P.mc;m.fillRect(tx*150/W,ty*150/H,150/W+.6,150/H+.6)}
 if(th==='town'){g.font='28px serif';g.textAlign='center';g.textBaseline='middle';const fx=24*TS,fy=22*TS;ell(g,'#6a6a78',fx,fy,34,26);ell(g,'#4aa0e0',fx,fy,28,20);ell(g,'#8fc4ff',fx,fy-3,14,8);g.fillStyle='#c9c9d8';g.fillRect(fx-3,fy-12,6,20);ell(g,'#e8f4ff',fx,fy-14,5,3)}
 return{cv:map,mini}}
