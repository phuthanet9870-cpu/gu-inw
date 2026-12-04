import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Shockwave", "Shockwave - original skill effect for Runeforge Online", "fire", 1, (p,u,C)=>{impact(p,u,C,{t0:.05,r:72,c:6});ringOut(p,u,C,{r:80,c:5,d:.12,w:3});for(let i=-5;i<=5;i++){const e=seg(u,.1,.5);p.line(i*9*e,0,i*10*e+rand(i,2)*8,-16*e*rand(i,5),C[4],(1-seg(u,.5,1)));}});
export const meta = e.meta; export const draw = e.draw;
