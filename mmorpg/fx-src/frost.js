import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Frost Shard", "Frost Shard - original skill effect for Runeforge Online", "ice", 0.9, (p,u,C)=>{const A=env(u,.05,.6);p.glow(0,-30,26+26*seg(u,0,.25),C[5],.6*(1-seg(u,.2,.9)));if(u<.2)star(p,0,-30,20*(1-u/.2)+3,WHITE,1,.8);
for(let i=0;i<9;i++){const a=-Math.PI*(.05+.9*rand(i,1)),s=seg(u,.02,.8),L=(14+20*rand(i,2))*ease.outCubic(s),x=Math.cos(a)*26*ease.outCubic(s),y=-26+Math.sin(a)*26*ease.outCubic(s)*.8+22*s*s;shard(p,x,y,a,L*.5,3,i%2?C[6]:C[5],1-s*.8);}
ringOut(p,u,C,{y:-26,r:36,sq:.9,c:6,d:.03});for(let i=0;i<10;i++){const s=(u*1.2+rand(i,1))%1;p.dot((rand(i,2)-.5)*50,-50+s*50,i%2?WHITE:C[6],Math.sin(s*Math.PI)*A)}});
export const meta = e.meta; export const draw = e.draw;
