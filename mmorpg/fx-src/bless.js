import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Blessing", "Blessing - original skill effect for Runeforge Online", "holy", 1.3, (p,u,C)=>{const g=env(u,.15,.78);rays(p,u,C,{n:12,y:-36,r1:50,c:6,spin:u,a:.8});p.glow(0,-34,44,C[5],.5*g);
for(let i=0;i<5;i++){const an=i*TAU/5+u*3;star(p,Math.cos(an)*34,-34+Math.sin(an)*34,5,C[7],g,u*5)}column(p,u,C,{w:10,h:96,c:6,a:.7});motes(p,u,C,{n:16,spread:30,h:90,c:6});ringOut(p,u,C,{r:44,c:6});});
export const meta = e.meta; export const draw = e.draw;
