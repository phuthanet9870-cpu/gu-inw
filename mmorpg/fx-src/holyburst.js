import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Holy Burst", "Holy Burst - original skill effect for Runeforge Online", "holy", 1, (p,u,C)=>{p.glow(0,-32,16+70*ease.outCubic(seg(u,0,.4)),C[6],.8*(1-seg(u,.3,1)));rays(p,u,C,{n:14,y:-32,r1:72,c:6,spin:u});ringOut(p,u,C,{y:-32,r:56,sq:1,c:6,w:3});});
export const meta = e.meta; export const draw = e.draw;
