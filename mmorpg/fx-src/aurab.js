import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Aura Blade", "Aura Blade - original skill effect for Runeforge Online", "electric", 1.4, (p,u,C)=>{const g=env(u,.15,.75);for(let i=0;i<7;i++){const x=-24+i*8,h=(28+rand(i,1)*24)*g,w=Math.sin(u*14+i);p.line(x,0,x+w*2,-h,C[5],g);p.line(x+1,0,x+1+w*2,-h*.8,WHITE,g*.8);}p.glow(0,-24,44,C[4],.4*g);orbit(p,u,C,{n:3,r:30,y:-20,c:6});});
export const meta = e.meta; export const draw = e.draw;
