import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Aura Blade", "Aura Blade - original skill effect for Runeforge Online", "electric", 1.6, (p,u,C)=>{const g=env(u,.15,.8),b=ease.outCubic(seg(u,0,.25));p.glow(0,-34,50,C[3],.4*g);
p.poly([[-4,-86*b-4],[4,-86*b-4],[4,-26],[-4,-26]],C[5],g);p.poly([[0,-86*b-4],[4,-86*b-4],[4,-26],[0,-26]],C[7],g);p.tri(-4,-86*b-4,4,-86*b-4,0,-98*b-4,WHITE,g);p.rect(-12,-26,24,4,C[4],g);p.rect(-3,-22,6,12,C[3],g);
for(let i=0;i<18;i++){const x=(rand(i,1)-.5)*14,s=(u*1.8+rand(i,2))%1,y=-26-s*70*b;p.dot(x*(1-s*.4)+Math.sin(u*14+i)*2,y,i%3?C[6]:WHITE,Math.sin(s*Math.PI)*g)}
for(let k=0;k<3;k++){for(let j=0;j<70*b;j+=2){const w=Math.sin(j*.25-u*22+k*2)*(3+k);p.dot(w*(k%2?1:-1),-26-j,C[5-k%2],g*.5*(1-j/90))}}orbit(p,u,C,{n:3,r:26,y:-34,c:6,s:2,sp:1.5});ringOut(p,u,C,{r:36,c:5});});
export const meta = e.meta; export const draw = e.draw;
