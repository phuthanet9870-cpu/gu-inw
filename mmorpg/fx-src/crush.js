import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Crushing Blow", "Crushing Blow - original skill effect for Runeforge Online", "stone", 0.8, (p,u,C)=>{slashArc(p,u,C,{r:40,y:-34,a0:-2.6,a1:.4,w:9,c:6});impact(p,u,C,{t0:.35,r:36,c:5,y:-6});});
export const meta = e.meta; export const draw = e.draw;
