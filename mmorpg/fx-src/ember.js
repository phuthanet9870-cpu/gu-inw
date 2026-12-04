import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Ember Bolt", "Ember Bolt - original skill effect for Runeforge Online", "fire", 1.1, (p,u,C)=>{const e=seg(u,0,.2),A=1-seg(u,.55,1);p.glow(0,-30,24+50*ease.outCubic(e),C[4],.8*A);p.glow(0,-30,12+20*e,WHITE,.8*(1-seg(u,.1,.4)));if(u<.25)star(p,0,-30,26*(1-u/.25)+4,C[7],1,.3);
for(let i=0;i<9;i++){const x=(i-4)*7*ease.outCubic(seg(u,0,.3)),h=(22+rand(i,1)*34)*Math.sin(Math.min(1,seg(u,.05,.8))*Math.PI),w=Math.sin(u*24+i*2);for(let j=0;j<h;j++){const q=j/h;p.dot(x+w*3*q*q,-j-2,q>.75?C[7]:q>.45?C[6]:q>.2?C[5]:C[3],A*(1-q*.3));p.dot(x+1+w*3*q*q,-j-2,q>.5?C[6]:C[4],A*.7)}}
for(let i=0;i<16;i++){const s=seg(u,.05,1),a=-Math.PI*(.1+.8*rand(i,1)),sp=30+60*rand(i,2);p.dot(Math.cos(a)*sp*s,-6+Math.sin(a)*sp*s+50*s*s,i%3?C[6]:WHITE,1-s)}ringOut(p,u,C,{r:48,c:5,d:.02});});
export const meta = e.meta; export const draw = e.draw;
