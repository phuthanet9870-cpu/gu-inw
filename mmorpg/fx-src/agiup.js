import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Swift Wind", "Swift Wind - original skill effect for Runeforge Online", "leaf", 1.2, (p,u,C)=>{const g=env(u,.1,.78);for(let k=0;k<3;k++){for(let j=0;j<44;j++){const q=j/44,a=u*7+q*7+k*2.1,r=10+q*24,y=-4-q*78+ (k-1)*0;p.dot(Math.cos(a)*r,y+Math.sin(a)*r*.3,q>.8?WHITE:C[5+(k%2)],g*(1-q)*1.1);p.dot(Math.cos(a)*r+1,y+Math.sin(a)*r*.3,C[4],g*(1-q)*.6)}}
for(let i=0;i<8;i++){const y=-70+i*9,s=(u*3+rand(i,3))%1,x=-50+s*100;p.line(x,y,x-20,y,C[6],Math.sin(s*Math.PI)*g);p.dot(x,y,WHITE,Math.sin(s*Math.PI)*g)}
for(let i=0;i<6;i++){const s=(u*1.5+i/6)%1,a=i*1.9;p.tri(Math.cos(a)*30,-10-s*70,Math.cos(a)*30+5,-6-s*70,Math.cos(a)*30+2,-14-s*70,C[6],Math.sin(s*Math.PI)*g)}ringOut(p,u,C,{r:40,c:6});p.glow(0,-30,34,C[4],.28*g);});
export const meta = e.meta; export const draw = e.draw;
