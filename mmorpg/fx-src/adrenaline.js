import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Adrenaline", "Adrenaline - original skill effect for Runeforge Online", "blood", 1.1, (p,u,C)=>{const b=1+.18*Math.sin(u*TAU*3.5),g=env(u,.1,.78);p.glow(0,-34,50*b,C[3],.55*g);p.glow(0,-34,28*b,C[5],.5*g);for(let k=0;k<2;k++)ringOut(p,u,C,{y:-34,r:54,sq:1,c:5,d:k*.2});
heart(p,0,-34,14*b,C[3],g);heart(p,0,-36,11*b,C[5],g);heart(p,-1,-38,5*b,WHITE,g*.9);for(let i=0;i<12;i++){const s=(u*1.4+rand(i,1))%1,a=rand(i,2)*TAU;p.dot(Math.cos(a)*(14+s*30),-34+Math.sin(a)*(14+s*30),i%3?C[6]:WHITE,Math.sin(s*Math.PI)*g)}});
export const meta = e.meta; export const draw = e.draw;
