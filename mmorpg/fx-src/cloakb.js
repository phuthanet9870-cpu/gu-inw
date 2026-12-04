import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Shadow Cloak", "Shadow Cloak - original skill effect for Runeforge Online", "shadow", 1.3, (p,u,C)=>{const g=env(u,.3,.7);for(let k=0;k<4;k++)eRing(p,0,-30,24+k*5+3*Math.sin(u*9+k),38+k*3,C[3+k],g*.9,2);
for(let i=0;i<18;i++){const s=(u*1.2+rand(i,1))%1;p.dot((rand(i,2)-.5)*54,-62+s*60,i%3?C[6]:WHITE,Math.sin(s*Math.PI)*g)}p.glow(0,-30,44,C[5],.35*g);
for(let i=0;i<7;i++){const y=-56+i*8,s=(u*3+rand(i,2))%1,x=44-s*88;p.line(x,y,x+22,y,C[6],Math.sin(s*Math.PI)*g);p.line(x+4,y,x+22,y,WHITE,Math.sin(s*Math.PI)*g*.6)}});
export const meta = e.meta; export const draw = e.draw;
