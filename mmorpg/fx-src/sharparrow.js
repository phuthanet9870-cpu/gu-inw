import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Sharp Shooting", "Sharp Shooting - original skill effect for Runeforge Online", "metal", 0.95, (p,u,C)=>{const e=seg(u,0,.28);if(e<1){const x=-84+84*ease.inQuad(e);for(let i=0;i<30;i++)p.dot(x-i*1.6,-34+Math.sin(i*.5)*.0,C[3+(i%4)],(1-i/30));p.beam(x-46,-34,x,-34,2,C[5],.9);p.line(x-46,-34,x,-34,WHITE,1);p.tri(x,-39,x,-29,x+12,-34,WHITE,1);p.glow(x,-34,16,C[6],.7)}
impact(p,u,C,{t0:.28,r:34,c:6,y:-34});for(let i=0;i<8;i++){const s=seg(u,.28,.8),a=i*TAU/8;p.line(Math.cos(a)*8*s,-34+Math.sin(a)*8*s,Math.cos(a)*(10+36*s),-34+Math.sin(a)*(10+36*s),i%2?WHITE:C[6],1-s)}});
export const meta = e.meta; export const draw = e.draw;
