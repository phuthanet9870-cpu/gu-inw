import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Lightning Bolt", "Lightning Bolt - original skill effect for Runeforge Online", "electric", 0.9, (p,u,C)=>{bolt(p,u,C,{x:-26,seed:1});bolt(p,u,C,{x:0,t0:.15,t1:.4,seed:2});bolt(p,u,C,{x:26,t0:.25,t1:.5,seed:3});impact(p,u,C,{t0:.2,r:58,c:6,y:-2});});
export const meta = e.meta; export const draw = e.draw;
