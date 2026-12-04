import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Fury Quicken", "Fury Quicken - original skill effect for Runeforge Online", "volt", 1.1, (p,u,C)=>{const g=env(u,.1,.78);for(let k=0;k<3;k++){const s=(u*1.6+k/3)%1,y=-8-s*84,a=Math.sin(s*Math.PI)*g;for(const d of [-1,1]){p.line(d*12,y,0,y-9,C[6],a);p.line(d*12,y+1,0,y-8,WHITE,a*.8)}p.line(-12,y-9,0,y-18,C[5],a);p.line(12,y-9,0,y-18,C[5],a)}
for(let i=0;i<3;i++){const x=-18+i*18,ph=Math.sin(u*TAU*4+i*2);const a=g*(.25+.35*(i==1?1:0));slashArc(p,(u*3.2)%1,C,{r:30,y:-30,a0:-2.2,a1:-.4,w:5,c:6})}
ringOut(p,u,C,{r:40,c:6});p.glow(0,-30,34,C[4],.3*g);for(let i=0;i<10;i++){const s=(u*2+rand(i,1))%1;p.line(-50+rand(i,2)*100,-s*80,-50+rand(i,2)*100,-s*80-12,C[6],Math.sin(s*Math.PI)*g*.7)}});
export const meta = e.meta; export const draw = e.draw;
