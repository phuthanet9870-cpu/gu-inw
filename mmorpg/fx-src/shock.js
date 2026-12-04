import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Shockwave", "Shockwave - original skill effect for Runeforge Online", "fire", 1.1, (p,u,C)=>{p.glow(0,-14,70*seg(u,0,.3),C[5],.8*(1-seg(u,.2,.8)));impact(p,u,C,{t0:.04,r:78,c:6});ringOut(p,u,C,{r:90,c:5,d:.1,w:4});ringOut(p,u,C,{r:60,c:6,d:.18,w:2});
for(let i=-6;i<=6;i++){const e=seg(u,.08+Math.abs(i)*.012,.5),h=(10+rand(i,5)*18)*Math.sin(e*Math.PI);for(let j=0;j<h;j++)p.dot(i*11*ease.outCubic(seg(u,.05,.5))+(rand(i,j)-.5)*4,-j,j>h*.7?C[7]:C[4+(j%2)],1-seg(u,.6,1))}});
export const meta = e.meta; export const draw = e.draw;
