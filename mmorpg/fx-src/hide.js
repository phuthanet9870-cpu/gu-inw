import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Hiding", "Hiding - original skill effect for Runeforge Online", "shadow", 0.9, (p,u,C)=>{for(let i=0;i<10;i++){const an=i*TAU/10+rand(i,1),e=ease.outCubic(seg(u,0,.7)),d=e*(14+rand(i,2)*26);p.disc(Math.cos(an)*d,-30+Math.sin(an)*d*.7-e*10,5+4*e,C[2+(i%3)],.7*(1-seg(u,.5,1)));}eRing(p,0,0,28*(1-seg(u,.3,1)),7*(1-seg(u,.3,1)),C[5],.9,2);});
export const meta = e.meta; export const draw = e.draw;
