import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Adrenaline", "Adrenaline - original skill effect for Runeforge Online", "blood", 1, (p,u,C)=>{const b=1+.15*Math.sin(u*TAU*3),g=env(u,.1,.75);p.glow(0,-32,42*b,C[4],.5*g);heart(p,0,-34,13*b,C[5],g*.9);heart(p,0,-34,7*b,C[7],g);ringOut(p,u,C,{y:-34,r:50,sq:1,c:5});motes(p,u,C,{n:12,spread:20,h:70,c:6});});
export const meta = e.meta; export const draw = e.draw;
