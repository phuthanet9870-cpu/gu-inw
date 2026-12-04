import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Quicken", "Quicken - original skill effect for Runeforge Online", "volt", 1, (p,u,C)=>{for(let k=0;k<5;k++){const s=(u*2+k*.21)%1,x=-30+k*15;p.line(x,-s*90,x-4,-s*90-26,C[5],Math.sin(s*Math.PI)*env(u,.1,.8));}ringOut(p,u,C,{r:40,c:6});p.glow(0,-30,30,C[4],.3*env(u));});
export const meta = e.meta; export const draw = e.draw;
