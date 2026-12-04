import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Smite", "Smite - original skill effect for Runeforge Online", "holy", 1.1, (p,u,C)=>{column(p,u,C,{w:14,h:160,c:6});const e=seg(u,.14,.5);if(e>0&&e<1){p.glow(0,-4,26+40*e,WHITE,.8*(1-e));star(p,0,-6,36*(1-e)+4,WHITE,1,0)}impact(p,u,C,{t0:.14,r:56});for(let i=0;i<6;i++){const s=seg(u,.2,.9),a=-Math.PI/2+(i-2.5)*.4;spark(p,Math.cos(a)*40*s,-6+Math.sin(a)*60*s,5*(1-s),WHITE,1-s)}});
export const meta = e.meta; export const draw = e.draw;
