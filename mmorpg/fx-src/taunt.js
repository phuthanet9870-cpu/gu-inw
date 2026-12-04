import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Provoke", "Provoke - original skill effect for Runeforge Online", "blood", 1.2, (p,u,C)=>{const g=env(u,.1,.7),pp=1+.2*Math.sin(u*38);for(let k=0;k<3;k++)ringOut(p,u,C,{y:-30,r:50,sq:1,c:5,d:k*.12,w:2});
p.glow(0,-76,18,C[4],.5*g);p.poly([[-5,-92],[5,-92],[3,-76],[-3,-76]],C[6],g);p.disc(0,-70,3.2*pp,C[6],g);p.disc(0,-70,1.5,WHITE,g);
const sh=seg(u,.35,.9);const col=C[5];const sx=0,sy=-30;const A=g*(1-sh*.6);p.poly([[sx-14,sy-16],[sx+14,sy-16],[sx+14,sy+4],[sx,sy+18],[sx-14,sy+4]],C[3],A*.8);p.poly([[sx-10,sy-12],[sx+10,sy-12],[sx+10,sy+2],[sx,sy+13],[sx-10,sy+2]],C[5],A*.8);
if(sh>0){p.line(0,sy-16,-3,sy-4,C[0],1);p.line(-3,sy-4,3,sy+4,C[0],1);p.line(3,sy+4,0,sy+17,C[0],1);for(let i=0;i<8;i++){const a=i*TAU/8;p.dot(Math.cos(a)*(10+30*sh),sy+Math.sin(a)*(10+30*sh),C[6],1-sh)}}
for(let i=0;i<8;i++){const a=i*TAU/8+.3,d=70*(1-ease.outCubic(seg(u,0,.5)))+12;p.line(Math.cos(a)*d,-30+Math.sin(a)*d,Math.cos(a)*(d+10),-30+Math.sin(a)*(d+10),C[6],g*.8)}});
export const meta = e.meta; export const draw = e.draw;
