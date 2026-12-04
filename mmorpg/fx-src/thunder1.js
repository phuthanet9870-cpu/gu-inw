import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Single lightning strike", "Single lightning strike - original skill effect for Runeforge Online", "electric", 0.7, (p,u,C)=>{bolt(p,u,C,{x:0,t0:.05,t1:.28,seed:2,c:6});if(u>.05&&u<.3){p.glow(0,-60,50,C[4],.4*(1-seg(u,.1,.3)))}impact(p,u,C,{t0:.08,r:42,c:6,y:-2});for(let i=0;i<5;i++){const s=seg(u,.1,.7),a=-Math.PI*(.15+.7*rand(i,1));spark(p,Math.cos(a)*26*s,-4+Math.sin(a)*34*s,4*(1-s),WHITE,1-s)}});
export const meta = e.meta; export const draw = e.draw;
