import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Envenom", "Envenom - original skill effect for Runeforge Online", "poison", 1.2, (p,u,C)=>{const g=env(u,.1,.75);const b=seg(u,.05,.4);const bx=ease.outCubic(b);p.glow(0,-30,40,C[4],.35*g);for(let i=0;i<5;i++){const x=(i-2)*10,s=(u*1.6+rand(i,1))%1,y=-60+s*50;p.disc(x,y,2.2,C[6],Math.sin(s*Math.PI)*g);p.line(x,y-6,x,y,C[5],Math.sin(s*Math.PI)*g*.7)}
for(let i=0;i<8;i++){const a=i*TAU/8+u*2,r=22+6*Math.sin(u*7+i),x=Math.cos(a)*r,y=-26+Math.sin(a)*r*.6,rr=4+3*rand(i,1);eRing(p,x,y,rr,rr,C[6],g*.9,1);p.disc(x,y,rr*.6,C[4],g*.4);p.dot(x-rr*.4,y-rr*.4,WHITE,g)}
p.glow(0,-4,38,C[3],.5*g);eRing(p,0,-2,30*bx,9*bx,C[5],g,2);for(let i=0;i<10;i++){const s=(u*1.2+rand(i,5))%1;p.dot((rand(i,6)-.5)*44,-4-s*40,i%3?C[6]:C[7],Math.sin(s*Math.PI)*g)}
p.poly([[-9,-48],[9,-48],[8,-40],[3,-36],[3,-31],[-3,-31],[-3,-36],[-8,-40]],C[7],g*.9);p.disc(-4,-43,2,C[0],g);p.disc(4,-43,2,C[0],g);});
export const meta = e.meta; export const draw = e.draw;
