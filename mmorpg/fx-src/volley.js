import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Arrow Volley", "Arrow Volley - original skill effect for Runeforge Online", "wood", 1, (p,u,C)=>{for(let k=0;k<8;k++){const e=seg(u,k*.045,k*.045+.4);if(e<=0||e>=1)continue;const x=-42+k*12,y=-150+148*ease.inQuad(e);p.beam(x,y-28,x,y,1.4,C[4],.8);p.line(x,y-28,x,y,C[7],1);p.tri(x-3,y,x+3,y,x,y+8,WHITE,1);p.glow(x,y,7,C[6],.5)}
for(let k=0;k<8;k++){const e=seg(u,k*.045+.38,k*.045+.8);if(e<=0||e>=1)continue;const x=-42+k*12;p.line(x,-2,x,-14*(1-e)-2,C[5],1-e);spark(p,x,-3,6*(1-e),WHITE,1-e);for(let i=0;i<3;i++)p.dot(x+(i-1)*6*e,-3-8*e*rand(i,k),C[6],1-e)}ringOut(p,u,C,{r:56,c:5,d:.5,w:2});});
export const meta = e.meta; export const draw = e.draw;
