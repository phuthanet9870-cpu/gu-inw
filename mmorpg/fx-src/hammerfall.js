import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Hammer Fall", "Hammer Fall - original skill effect for Runeforge Online", "metal", 1.1, (p,u,C)=>{const e=seg(u,0,.3);if(e<1){const y=-150+142*e*e;p.rect(-16,y-14,32,20,C[5],1);p.rect(-16,y-14,32,5,WHITE,.9);p.rect(-16,y+2,32,4,C[3],1);p.rect(-3,y+6,6,40,C[2],1);p.glow(0,y,20,C[6],.5)}
impact(p,u,C,{t0:.3,r:72,c:6});const t=seg(u,.3,.9);for(let i=0;i<7;i++){const a=i*TAU/7+.2,d=70*ease.outCubic(t);p.line(0,0,Math.cos(a)*d,Math.sin(a)*d*.3,C[1],(1-t)*.9);p.line(0,1,Math.cos(a)*d*.9,Math.sin(a)*d*.27+1,C[6],(1-t)*.6)}
const st=env(seg(u,.35,1),.1,.8);for(let i=0;i<3;i++){const a=u*9+i*TAU/3;star(p,Math.cos(a)*18,-66+Math.sin(a)*5,5,C[7],st,u*8)}});
export const meta = e.meta; export const draw = e.draw;
