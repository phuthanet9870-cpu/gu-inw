import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Concentration", "Concentration - original skill effect for Runeforge Online", "holy", 1.2, (p,u,C)=>{const g=env(u,.15,.75),e=1-ease.outCubic(seg(u,0,.6));const R=64*e+14;eRing(p,0,-34,R,R,C[6],g,2);eRing(p,0,-34,R*.55,R*.55,C[5],g,1);
for(let i=0;i<4;i++){const a=i*Math.PI/2;p.line(Math.cos(a)*(R+10),-34+Math.sin(a)*(R+10),Math.cos(a)*(R*.3),-34+Math.sin(a)*(R*.3),C[7],g);p.line(Math.cos(a)*(R+2),-34+Math.sin(a)*(R+2),Math.cos(a)*(R+10),-34+Math.sin(a)*(R+10),WHITE,g)}
p.glow(0,-34,22,C[5],.55*g);p.disc(0,-34,2.6,WHITE,g);const eye=seg(u,.5,.8);if(eye>0)star(p,0,-34,16*Math.sin(eye*Math.PI)+3,WHITE,g,0);ringOut(p,u,C,{y:-34,r:44,sq:1,c:6,d:.55});});
export const meta = e.meta; export const draw = e.draw;
