import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Quicken", "Quicken - original skill effect for Runeforge Online", "volt", 1, (p,u,C)=>{const g=env(u,.1,.8);for(let k=0;k<7;k++){const s=(u*2.2+k*.17)%1,x=-34+k*11,L=18+rand(k,2)*14,y=-s*100+8;p.beam(x,y,x-3,y-L,1.6,C[4],Math.sin(s*Math.PI)*g);p.line(x,y,x-3,y-L,WHITE,Math.sin(s*Math.PI)*g)}
ringOut(p,u,C,{r:42,c:6});p.glow(0,-30,34,C[4],.35*g);for(let i=0;i<3;i++){const s=(u*1.5+i/3)%1;p.glow(-20+i*20,-8-s*40,8,C[6],.6*Math.sin(s*Math.PI)*g)}});
export const meta = e.meta; export const draw = e.draw;
