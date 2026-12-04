import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Kyrie Eleison", "Kyrie Eleison - original skill effect for Runeforge Online", "holy", 1.4, (p,u,C)=>{const e=seg(u,0,.25),g=env(u,.2,.75);for(let i=0;i<24;i++){const a0=(i*TAU)/24,a1=((i+1)*TAU)/24;p.arc(0,-34,40*e,3,a0,a1,i%2?C[6]:C[5],g*.8);}p.glow(0,-34,50,C[5],.28*g);for(let i=0;i<8;i++){const an=i*TAU/8+u*2;p.dot(Math.cos(an)*44*e,-34+Math.sin(an)*44*e,WHITE,g);}});
export const meta = e.meta; export const draw = e.draw;
