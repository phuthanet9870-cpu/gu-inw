import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Single meteor", "Single meteor - original skill effect for Runeforge Online", "fire", 0.9, (p,u,C)=>{const e=seg(u,0,.4);if(e<1){const x=-46*(1-e),y=-150*(1-e)-6,s=7;for(let i=1;i<16;i++)p.disc(x-i*1.1*1.3,y-i*3.8,s*(1-i/18),C[2+(i%4)],.75-i*.04);p.disc(x,y,s,C[6],1);p.disc(x+1,y,s*.55,WHITE,1);p.glow(x,y,s*3,C[5],.6)}
impact(p,u,C,{t0:.4,r:48,c:6,y:-2});const t=seg(u,.4,1);for(let i=0;i<6;i++){const h=(14+rand(i,1)*18)*Math.sin(t*Math.PI),x=(i-2.5)*7;for(let j=0;j<h;j++)p.dot(x+Math.sin(u*20+i)*2,-j-1,j>h*.7?C[7]:C[5],1)}});
export const meta = e.meta; export const draw = e.draw;
