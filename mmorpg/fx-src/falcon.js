import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Blitz Beat", "Blitz Beat - original skill effect for Runeforge Online", "wood", 1, (p,u,C)=>{const e=seg(u,0,.5),x=-60+60*e,y=-120+90*e;for(let i=1;i<10;i++){p.disc(x-i*5*(1-.2),y-i*4*(1-.3)-0,3-i*.25,C[3+(i%3)],.7-i*.06);}if(e<1){p.tri(x-10,y,x+10,y,x,y+10,C[6],1);p.tri(x-14,y-4,x-2,y,x-8,y-12,C[5],1);p.tri(x+14,y-4,x+2,y,x+8,y-12,C[5],1);}impact(p,u,C,{t0:.5,r:34,c:6,y:-26});});
export const meta = e.meta; export const draw = e.draw;
