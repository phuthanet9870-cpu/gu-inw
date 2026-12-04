import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Arrow Volley", "Arrow Volley - original skill effect for Runeforge Online", "wood", 0.9, (p,u,C)=>{for(let k=0;k<6;k++){const e=seg(u,k*.05,k*.05+.45);if(e<=0||e>=1)continue;const x=-34+k*14,y=-150+146*ease.inQuad?-150+146*e*e:0;p.line(x-3,y-22,x,y,C[6],1);p.tri(x-3,y,x+3,y,x,y+6,WHITE,1);if(e>.9)p.dot(x,0,C[7],1);}ringOut(p,u,C,{r:44,c:5,d:.45});});
export const meta = e.meta; export const draw = e.draw;
