import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Increase AGI", "Increase AGI - original skill effect for Runeforge Online", "leaf", 1, (p,u,C)=>{for(let k=0;k<4;k++){const s=(u*1.6+k/4)%1,x=-18+k*12;p.line(x,-s*96,x,-s*96-18,C[6],Math.sin(s*Math.PI)*env(u,.1,.75));p.line(x+1,-s*96,x+1,-s*96-12,WHITE,Math.sin(s*Math.PI)*env(u,.1,.75)*.8);}ringOut(p,u,C,{r:34,c:5});motes(p,u,C,{n:14,spread:24,h:70,c:6});});
export const meta = e.meta; export const draw = e.draw;
