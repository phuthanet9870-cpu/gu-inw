import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Adrenaline Rush", "Adrenaline Rush - original skill effect for Runeforge Online", "blood", 1.2, (p,u,C)=>{const g=env(u,.1,.78),b=1+.12*Math.sin(u*TAU*4);p.glow(0,-30,52*b,C[3],.5*g);for(let k=0;k<3;k++)ringOut(p,u,C,{y:-30,r:48,sq:1,c:5,d:k*.16});
for(let k=0;k<4;k++){const s=(u*2+k/4)%1,y=-4-s*86,a=Math.sin(s*Math.PI)*g;for(const d of [-1,1]){p.line(d*14,y,0,y-10,C[6],a);p.line(d*14,y+1,0,y-9,WHITE,a*.8)}}
for(let i=0;i<16;i++){const a=rand(i,1)*TAU,s=(u*1.8+rand(i,2))%1,d=10+s*34;p.line(Math.cos(a)*d,-30+Math.sin(a)*d,Math.cos(a)*(d+7),-30+Math.sin(a)*(d+7),i%2?C[6]:C[7],Math.sin(s*Math.PI)*g)}
slashArc(p,(u*2.6)%1,C,{r:26,y:-30,a0:-2.6,a1:-.2,w:6,c:6});slashArc(p,(u*2.6+.5)%1,C,{r:26,y:-30,a0:-.2,a1:-2.6,w:6,c:5,flip:-1});});
export const meta = e.meta; export const draw = e.draw;
