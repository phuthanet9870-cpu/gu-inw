import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Provoke", "Provoke - original skill effect for Runeforge Online", "blood", 1, (p,u,C)=>{for(let k=0;k<3;k++){ringOut(p,u,C,{y:-34,r:50,sq:1,c:5,d:k*.12,w:2});}const g=env(u,.1,.6);p.rect(-2,-62-4*Math.sin(u*20),4,14,C[6],g);p.disc(0,-44,2.2,C[6],g);p.glow(0,-34,34,C[4],.4*g);});
export const meta = e.meta; export const draw = e.draw;
