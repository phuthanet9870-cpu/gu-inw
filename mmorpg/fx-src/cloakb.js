import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Cloaking", "Cloaking - original skill effect for Runeforge Online", "shadow", 1.2, (p,u,C)=>{const g=env(u,.3,.7);for(let k=0;k<3;k++){eRing(p,0,-30,26+k*8+4*Math.sin(u*9+k),38+k*3,C[3+k],g,2);}for(let i=0;i<12;i++){const s=(u*1.2+rand(i,1))%1;p.dot((rand(i,2)-.5)*50,-60+s*58,C[6],Math.sin(s*Math.PI)*g);}p.glow(0,-30,40,C[4],.3*g);});
export const meta = e.meta; export const draw = e.draw;
