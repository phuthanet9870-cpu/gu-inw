import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Sweep", "Sweep - original skill effect for Runeforge Online", "metal", 1, (p,u,C)=>{slashArc(p,u,C,{r:56,y:-30,a0:-3.2,a1:.1,w:10,c:6});slashArc(p,u,C,{r:40,y:-26,a0:-3.0,a1:0,w:6,c:5});slashArc(p,u,C,{r:70,y:-34,a0:-3.1,a1:-.1,w:4,c:7});for(let i=0;i<5;i++){const q=seg(u,.1+i*.05,.45);spark(p,Math.cos(-3.1+3.2*q)*56,-30+Math.sin(-3.1+3.2*q)*56,5*(1-seg(u,.4,.9)),WHITE,q>0&&q<1?1:0)}});
export const meta = e.meta; export const draw = e.draw;
