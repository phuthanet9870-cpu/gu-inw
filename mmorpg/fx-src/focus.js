import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Concentration", "Concentration - original skill effect for Runeforge Online", "holy", 1, (p,u,C)=>{for(let i=0;i<3;i++){const e=1-ease.outCubic(seg(u,i*.06,.7));eRing(p,0,-34,70*e+8,70*e+8,C[4+(i%2)],env(u,.2,.7),2);}p.glow(0,-34,24,C[6],.5*env(u));p.disc(0,-34,2,WHITE,env(u));});
export const meta = e.meta; export const draw = e.draw;
