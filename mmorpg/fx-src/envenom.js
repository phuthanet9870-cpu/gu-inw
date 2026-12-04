import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Envenom", "Envenom - original skill effect for Runeforge Online", "poison", 1, (p,u,C)=>{for(let k=0;k<3;k++){const x=-24+k*24,e=seg(u,k*.08,.4+k*.08);const y=-130+120*e;if(e<1){p.line(x,y,x,y+22,C[6],1);p.disc(x,y+24,2,C[7],1);}else eRing(p,x,0,10*seg(u,.45,.8),3,C[5],1-seg(u,.6,1));}motes(p,u,C,{n:14,spread:30,h:50,y:-4,c:5});p.glow(0,-4,40,C[3],.35*env(u,.3,.7));});
export const meta = e.meta; export const draw = e.draw;
