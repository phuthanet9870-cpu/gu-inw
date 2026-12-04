import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Cure", "Cure - original skill effect for Runeforge Online", "cyber", 1.1, (p,u,C)=>{const g=env(u,.1,.75);for(let k=0;k<4;k++){const s=(u*1.3+k/4)%1;eRing(p,0,-4-s*76,24-s*6,7,C[6],Math.sin(s*Math.PI)*g,2);eRing(p,0,-4-s*76,24-s*6,7,WHITE,Math.sin(s*Math.PI)*g*.5,1)}
for(let i=0;i<16;i++){const s=(u*1.1+rand(i,1))%1,a=s*9+i;p.dot(Math.cos(a)*(22-s*8),-4-s*80,i%3?C[6]:WHITE,Math.sin(s*Math.PI)*g)}p.glow(0,-34,40,C[4],.35*g);crossG(p,0,-38-10*u,6,WHITE,g*.9);ringOut(p,u,C,{r:36,c:5});});
export const meta = e.meta; export const draw = e.draw;
