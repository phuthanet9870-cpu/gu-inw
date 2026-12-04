import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Gale Spark", "Gale Spark - original skill effect for Runeforge Online", "cyber", 1, (p,u,C)=>{const A=1-seg(u,.55,1),f=Math.floor(u*22);for(let b=0;b<5;b++){const a0=b*TAU/5+rand(b,f)*.6;let x=0,y=-30;for(let s=0;s<6;s++){const nx=x+Math.cos(a0+(rand(s,b,f)-.5)*1.2)*11,ny=y+Math.sin(a0+(rand(s,b,f)-.5)*1.2)*11*.9;const k=seg(u,b*.03,b*.03+.25);if(k>0&&s/6<k){p.line(x,y,nx,ny,C[6],A);p.line(x+1,y,nx+1,ny,WHITE,A*.8)}x=nx;y=ny}}
p.glow(0,-30,26+20*Math.sin(u*30)**2,C[5],.7*A);if(u<.3)star(p,0,-30,20*(1-u/.3)+4,WHITE,1,u*3);
for(let k=0;k<2;k++){for(let i=0;i<30;i++){const a=u*9+i*.21+k*3.1,r=8+i*1.7;p.dot(Math.cos(a)*r,-30+Math.sin(a)*r*.45,i%4?C[5]:WHITE,A*(1-i/34)*.8)}}ringOut(p,u,C,{y:-30,r:48,sq:.4,c:6,d:.05});});
export const meta = e.meta; export const draw = e.draw;
