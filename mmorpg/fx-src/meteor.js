import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Meteor Storm", "Meteor Storm - original skill effect for Runeforge Online", "fire", 1.6, (p,u,C)=>{for(let k=0;k<3;k++){const e=fall(p,u,C,{x:-34+k*34,c:6,size:7,t0:k*.18,t1:k*.18+.4,from:-170,y:-6,trail:16});impact(p,u,C,{t0:k*.18+.4,r:46,c:6,y:-4+k*0});}});
export const meta = e.meta; export const draw = e.draw;
