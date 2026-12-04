import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Hiding", "Hiding - original skill effect for Runeforge Online", "shadow", 1, (p,u,C)=>{for(let i=0;i<14;i++){const an=i*TAU/14+rand(i,1),e=ease.outCubic(seg(u,0,.7)),d=e*(12+rand(i,2)*30),r=5+6*e;p.disc(Math.cos(an)*d,-30+Math.sin(an)*d*.7-e*10,r,C[1+(i%3)],.75*(1-seg(u,.5,1)));p.disc(Math.cos(an)*d-1,-31+Math.sin(an)*d*.7-e*10,r*.5,C[4],.5*(1-seg(u,.5,1)))}
eRing(p,0,0,30*(1-seg(u,.3,1)),8*(1-seg(u,.3,1)),C[6],.9,2);for(let i=0;i<10;i++){const s=seg(u,.2,1);p.dot((rand(i,3)-.5)*36,-4-s*50*rand(i,4),C[7],(1-s))}});
export const meta = e.meta; export const draw = e.draw;
