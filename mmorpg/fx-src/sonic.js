import { eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Sonic Blow", "Sonic Blow - original skill effect for Runeforge Online", "arcane", 0.9, (p,u,C)=>{for(let i=0;i<5;i++){const e=seg(u,i*.1,i*.1+.25),a=-.5+i*.3,x=Math.cos(a)*40*(i%2?-1:1),y=-34+(i-2)*8;if(e>0&&e<1)p.line(x-18,y-10,x+18,y+10,i%2?WHITE:C[6],1-e);}ringOut(p,u,C,{y:-34,r:44,sq:.55,c:6,d:.25});p.glow(0,-34,40,C[4],.4*env(u));});
export const meta = e.meta; export const draw = e.draw;
