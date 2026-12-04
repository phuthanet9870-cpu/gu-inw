import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Blessing", "Blessing - original skill effect for Runeforge Online", "holy", 1.2, (p,u,C)=>{rays(p,u,C,{n:16,y:-30,r1:60,spin:u});p.glow(0,-30,40,C[6],.6*env(u));for(let i=0;i<4;i++){const an=i*TAU/4+u*3;p.dot(Math.cos(an)*34,-30+Math.sin(an)*34,WHITE,env(u));p.glow(Math.cos(an)*34,-30+Math.sin(an)*34,6,C[5],.6*env(u));}motes(p,u,C,{n:12,spread:34,h:90});});
export const meta = e.meta; export const draw = e.draw;
