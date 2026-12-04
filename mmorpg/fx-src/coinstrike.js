import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Mammonite", "Mammonite - original skill effect for Runeforge Online", "gold", 0.9, (p,u,C)=>{const e=seg(u,0,.5);for(let i=0;i<9;i++){const an=i*TAU/9+.3,d=60*ease.outCubic(e)*(.5+rand(i,2)*.5);const x=Math.cos(an)*d,y=-30+Math.sin(an)*d*.8,w=Math.abs(Math.cos(u*16+i));p.ellipse(x,y,5*w+1,5,C[5],1-seg(u,.55,1));p.dot(x,y,WHITE,(1-seg(u,.55,1)));}p.glow(0,-30,30+30*e,C[5],.6*(1-e));});
export const meta = e.meta; export const draw = e.draw;
