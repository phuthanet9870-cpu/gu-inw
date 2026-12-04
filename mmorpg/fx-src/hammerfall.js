import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Hammer Fall", "Hammer Fall - original skill effect for Runeforge Online", "metal", 1, (p,u,C)=>{const e=seg(u,0,.35);if(e<1){const y=-140+130*e*e;p.rect(-14,y-12,28,18,C[5],1);p.rect(-14,y-12,28,4,WHITE,.9);p.rect(-3,y+6,6,36,C[3],1);}impact(p,u,C,{t0:.35,r:60,c:6});for(let i=0;i<5;i++){const s=seg(u,.35,.9);p.dot((rand(i,1)-.5)*70*s,-30-rand(i,2)*30*Math.sin(s*3)+10*s*s*10,C[7],1-s);p.dot((rand(i,3)-.5)*60*s,-20-rand(i,4)*20*Math.sin(s*3)+20*s*s*10,C[5],1-s);}});
export const meta = e.meta; export const draw = e.draw;
