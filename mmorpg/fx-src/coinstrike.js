import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Coin Strike", "Coin Strike - original skill effect for Runeforge Online", "gold", 1, (p,u,C)=>{const e=seg(u,0,.4),A=1-seg(u,.55,1);for(let i=0;i<7;i++){const k=seg(u,i*.04,i*.04+.3),a=-2.4+i*.55,sx=Math.cos(a)*70*(1-ease.outCubic(k)),sy=-30+Math.sin(a)*70*(1-ease.outCubic(k)),w=Math.abs(Math.cos(u*22+i));if(k<1){eRing(p,sx,sy,6*w+1,6,C[5],1,2);p.disc(sx,sy,Math.max(0,6*w-1),C[4],1);p.dot(sx-1,sy-2,WHITE,1)}}
const f=seg(u,.28,.8);p.glow(0,-30,20+40*f,C[5],.8*(1-f));if(f>0&&f<.4)star(p,0,-30,28*(1-f/.4)+4,WHITE,1,.5);for(let i=0;i<7;i++){const h=(14+rand(i,1)*20)*Math.sin(f*Math.PI)*(f>0?1:0),x=(i-3)*6;for(let j=0;j<h;j++)p.dot(x+Math.sin(u*20+i)*2*(j/h),-12-j,j>h*.7?C[7]:C[5],1-f*.5)}
for(let i=0;i<9;i++){const a=i*TAU/9+.4,s=seg(u,.3,1),d=50*ease.outCubic(s);if(s>0)eRing(p,Math.cos(a)*d,-30+Math.sin(a)*d*.7+30*s*s,3,3,C[5],1-s,1)}ringOut(p,u,C,{y:-6,r:44,c:6,d:.3});});
export const meta = e.meta; export const draw = e.draw;
