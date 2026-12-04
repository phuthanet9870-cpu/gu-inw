import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Sweep", "Sweep - original skill effect for Runeforge Online", "metal", 0.9, (p,u,C)=>{slashArc(p,u,C,{r:50,y:-30,a0:-3.1,a1:.1,w:8,c:6});slashArc(p,u,C,{r:38,y:-26,a0:-3.0,a1:0,w:5,c:5,flip:1});});
export const meta = e.meta; export const draw = e.draw;
