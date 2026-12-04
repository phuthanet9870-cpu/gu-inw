import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Soul Strike", "Soul Strike - original skill effect for Runeforge Online", "arcane", 1, (p,u,C)=>{for(let i=0;i<5;i++){const e=seg(u,i*.1,i*.1+.4),a=-1.2+i*.6;if(e>0&&e<1){const x=Math.cos(a)*60*e-30*(1-e)*0,y=-34-40*Math.sin(a)*e+0;p.disc(60*e*(i%2?1:-1)+0,-40-(i-2)*6,3,C[6],1);p.glow(60*e*(i%2?1:-1),-40-(i-2)*6,10,C[5],.6);}}p.glow(0,-34,18+40*seg(u,.4,.7),C[5],.6*(1-seg(u,.6,1)));ringOut(p,u,C,{y:-34,r:50,sq:1,c:6,d:.4});});
export const meta = e.meta; export const draw = e.draw;
