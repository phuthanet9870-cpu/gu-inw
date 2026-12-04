import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Mend", "Mend - original skill effect for Runeforge Online", "heal", 1, (p,u,C)=>{rune(p,u,C,{r:30,c:4,n:5});motes(p,u,C,{n:14,spread:24,h:70,c:6});const g=env(u,.15,.6);heart(p,0,-34-12*u,7,C[5],g);p.glow(0,-30,28,C[4],.4*g);});
export const meta = e.meta; export const draw = e.draw;
