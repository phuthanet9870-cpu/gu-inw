import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Sanctuary", "Sanctuary - original skill effect for Runeforge Online", "holy", 1.6, (p,u,C)=>{rune(p,u,C,{r:62,n:8,c:5,sq:.34});rune(p,u,C,{r:40,n:5,c:6,sq:.34,spin:-1});for(let k=0;k<8;k++){const x=-50+k*14,s=(u*1.1+k*.13)%1;p.line(x,-2,x,-2-s*50,C[6],Math.sin(s*Math.PI)*env(u,.15,.8));}motes(p,u,C,{n:20,spread:56,h:70,y:-4});});
export const meta = e.meta; export const draw = e.draw;
