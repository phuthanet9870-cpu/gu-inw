import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Arrow Rain", "Arrow Rain - original skill effect for Runeforge Online", "leaf", 1.5, (p,u,C)=>{rune(p,u,C,{r:62,n:6,c:4,sq:.34});for(let i=0;i<28;i++){const s=(u*2.2+rand(i,1))%1,x=(rand(i,2)-.5)*110,y=-4-(.7-Math.min(.7,s))*150;if(s<.7)p.line(x,y-16,x,y,C[6],env(u,.1,.85));else p.dot(x,-4,C[7],(1-(s-.7)/.3)*env(u,.1,.85));}});
export const meta = e.meta; export const draw = e.draw;
