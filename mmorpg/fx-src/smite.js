import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Smite", "Smite - original skill effect for Runeforge Online", "holy", 1, (p,u,C)=>{column(p,u,C,{w:12,h:150,c:6});if(u>.15)p.glow(0,-4,22+30*seg(u,.15,.5),WHITE,.7*(1-seg(u,.45,1)));impact(p,u,C,{t0:.15,r:48});});
export const meta = e.meta; export const draw = e.draw;
