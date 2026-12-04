import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Crushing Blow", "Crushing Blow - original skill effect for Runeforge Online", "stone", 1, (p,u,C)=>{slashArc(p,u,C,{r:44,y:-32,a0:-2.7,a1:.5,w:11,c:6});const t=seg(u,.3,.9);if(t>0){p.glow(0,-30,30*(1-t)+10,C[6],.8*(1-t));if(t<.35)star(p,0,-30,30*(1-t/.35)+4,WHITE,1,.4);for(let i=0;i<8;i++){const a=-Math.PI*(.1+.8*rand(i,1)),s=40*rand(i,2)+14;p.rect(Math.cos(a)*s*t*1.4,-24+Math.sin(a)*s*t+80*t*t,3,3,i%2?C[5]:C[7],1-t)}}
const st=env(seg(u,.35,1),.1,.8);for(let i=0;i<3;i++){const a=u*9+i*TAU/3;star(p,Math.cos(a)*16,-70+Math.sin(a)*5,5,C[7],st,u*8)}ringOut(p,u,C,{y:-6,r:50,c:5,d:.3});});
export const meta = e.meta; export const draw = e.draw;
