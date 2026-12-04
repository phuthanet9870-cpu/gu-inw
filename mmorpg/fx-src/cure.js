import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Cure", "Cure - original skill effect for Runeforge Online", "cyber", 1, (p,u,C)=>{for(let k=0;k<3;k++){const s=(u*1.4+k/3)%1;eRing(p,0,-6-s*70,22-s*8,6,C[6],Math.sin(s*Math.PI)*env(u,.1,.7));}motes(p,u,C,{n:16,spread:20,h:80,c:7});p.glow(0,-30,34,C[4],.35*env(u));});
export const meta = e.meta; export const draw = e.draw;
