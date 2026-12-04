import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Holy Burst", "Holy Burst - original skill effect for Runeforge Online", "holy", 1.1, (p,u,C)=>{rays(p,u,C,{n:16,y:-32,r1:78,c:6,spin:u*.6});ringOut(p,u,C,{y:-32,r:60,sq:1,c:6,w:3});ringOut(p,u,C,{y:-32,r:36,sq:1,c:7,d:.1});
const e=seg(u,0,.3);p.glow(0,-32,20+60*e,WHITE,.6*(1-seg(u,.15,.6)));for(let i=0;i<14;i++){const s=seg(u,.1,1),a=i*TAU/14+rand(i,1);spark(p,Math.cos(a)*(20+44*s*(.6+rand(i,2)*.6)),-32+Math.sin(a)*(20+44*s*(.6+rand(i,2)*.6)),4*(1-s),i%2?WHITE:C[6],1-s)}});
export const meta = e.meta; export const draw = e.draw;
