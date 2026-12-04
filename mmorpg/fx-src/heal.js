import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Heal", "Heal - original skill effect for Runeforge Online", "heal", 1.2, (p,u,C)=>{column(p,u,C,{w:20,h:130,c:5});rune(p,u,C,{r:46,c:4});ringOut(p,u,C,{r:52,c:6});motes(p,u,C,{n:22,spread:30,h:100,c:7});crossG(p,0,-40-14*u,9,WHITE,env(u,.15,.6));});
export const meta = e.meta; export const draw = e.draw;
