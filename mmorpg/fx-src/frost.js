import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Cold Bolt", "Cold Bolt - original skill effect for Runeforge Online", "ice", 0.9, (p,u,C)=>{const e=seg(u,0,.35);for(let i=0;i<5;i++){const x=(i-2)*12;const y=-140+130*e;if(e<1&&i%2==0){shard(p,x,y,Math.PI/2,18,3,C[6],1);}}ringOut(p,u,C,{r:44,c:6,d:.3});const s=seg(u,.35,.9);for(let i=0;i<9;i++){const an=-Math.PI/2+(i-4)*.32,L=(i%2?22:36)*ease.outCubic(s);if(s>0)shard(p,Math.cos(an)*6,0,an,L,4,C[i%2?5:6],env(u,.01,.8));}p.glow(0,-6,30,C[4],.4*(1-seg(u,.5,1)));});
export const meta = e.meta; export const draw = e.draw;
