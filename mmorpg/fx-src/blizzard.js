import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Storm Gust", "Storm Gust - original skill effect for Runeforge Online", "ice", 1.6, (p,u,C)=>{rune(p,u,C,{r:62,n:6,c:5,sq:.34});for(let i=0;i<36;i++){const s=(u*1.6+rand(i,1))%1,x=(rand(i,2)-.5)*120+s*20,y=-4-(1-s)*130;p.dot(x,y,i%4?C[6]:WHITE,Math.sin(s*Math.PI)*env(u,.1,.85));if(i%5==0)shard(p,x,y,Math.PI/2,7,2,C[5],Math.sin(s*Math.PI)*env(u,.1,.85));}p.glow(0,-30,60,C[3],.2*env(u));});
export const meta = e.meta; export const draw = e.draw;
