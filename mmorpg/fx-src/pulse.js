import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Pulse Burst", "Pulse Burst - original skill effect for Runeforge Online", "arcane", 1.1, (p,u,C)=>{const c=seg(u,0,.3),b=seg(u,.28,.7),A=1-seg(u,.55,1);if(u<.32){p.glow(0,-34,12+14*c,C[5],.8);p.disc(0,-34,2+8*c,C[6],1);p.disc(0,-34,1+4*c,WHITE,1);for(let i=0;i<10;i++){const a=i*TAU/10+u*8,d=50*(1-c)+6;p.dot(Math.cos(a)*d,-34+Math.sin(a)*d,C[6],1)}}
else{p.glow(0,-30,20+56*ease.outCubic(b),C[5],.7*A);p.glow(0,-30,14+24*b,WHITE,.7*A);p.disc(0,-30,30*ease.outCubic(b),C[4],.45*A);eRing(p,0,-30,34*ease.outCubic(b),34*ease.outCubic(b),WHITE,A,2)}
ringOut(p,u,C,{r:76,c:6,d:.3,w:3});ringOut(p,u,C,{r:52,c:5,d:.38});for(let i=0;i<16;i++){const a=i*TAU/16,s=seg(u,.3,1);p.line(Math.cos(a)*30*s,-30+Math.sin(a)*30*s*.8,Math.cos(a)*(34+30*s),-30+Math.sin(a)*(34+30*s)*.8,i%2?WHITE:C[6],A)}});
export const meta = e.meta; export const draw = e.draw;
