import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Thunder Storm", "Thunder Storm - original skill effect for Runeforge Online", "electric", 1.5, (p,u,C)=>{for(let k=0;k<4;k++){bolt(p,u,C,{x:-48+k*32,t0:k*.18,t1:k*.18+.2,seed:k+3});impact(p,u,C,{t0:k*.18+.1,r:34,c:6,y:-2});}p.glow(0,-100,70,C[3],.25*env(u,.1,.8));});
export const meta = e.meta; export const draw = e.draw;
