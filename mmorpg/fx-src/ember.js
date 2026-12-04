import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Fire Bolt", "Fire Bolt - original skill effect for Runeforge Online", "fire", 0.9, (p,u,C)=>{const e=seg(u,0,.4);if(e<1){const y=-140+120*e*e,x=-30*(1-e);for(let i=1;i<14;i++)p.disc(x+i*1.6,y-i*3.4,4-i*.27,C[2+(i%4)],.8-i*.05);p.disc(x,y,5,C[6],1);p.disc(x,y,2.5,WHITE,1);p.glow(x,y,16,C[5],.6);}impact(p,u,C,{t0:.4,r:52,c:6,y:-4});for(let i=0;i<7;i++){const s=seg(u,.4,1),x=(i-3)*8,h=(24+rand(i,1)*22)*Math.sin(s*Math.PI);p.line(x,0,x+Math.sin(u*30+i)*2,-h,C[5],1);p.line(x,0,x,-h*.6,C[7],1);}});
export const meta = e.meta; export const draw = e.draw;
