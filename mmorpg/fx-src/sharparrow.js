import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Sharp Shooting", "Sharp Shooting - original skill effect for Runeforge Online", "metal", 0.9, (p,u,C)=>{const e=seg(u,0,.3);if(e<1){const x=-80+80*e;p.line(x-40,-34,x,-34,C[5],1);p.line(x-40,-35,x,-35,WHITE,.9);p.tri(x,-38,x,-30,x+10,-34,WHITE,1);p.glow(x,-34,12,C[6],.7);}impact(p,u,C,{t0:.3,r:30,c:6,y:-34});for(let i=0;i<6;i++){const s=seg(u,.3,.9);p.line(0,-34,(rand(i,1)-.5)*80*s,-34+(rand(i,2)-.5)*80*s,C[6],(1-s));}});
export const meta = e.meta; export const draw = e.draw;
