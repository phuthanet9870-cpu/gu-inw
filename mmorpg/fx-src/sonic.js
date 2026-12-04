import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Sonic Blow", "Sonic Blow - original skill effect for Runeforge Online", "arcane", 1, (p,u,C)=>{const seq=[[-26,-46,26,-22],[26,-46,-26,-22],[-30,-34,30,-34],[0,-56,0,-12],[-24,-24,24,-46]];seq.forEach((s,i)=>{const e=seg(u,i*.11,i*.11+.2),A=1-seg(u,i*.11+.15,i*.11+.5);if(e<=0||A<=0)return;const x=s[0]+(s[2]-s[0])*e,y=s[1]+(s[3]-s[1])*e;p.beam(s[0],s[1],x,y,3*A+1,C[5],A);p.line(s[0],s[1],x,y,WHITE,A);spark(p,x,y,8*A,C[6],A);p.glow(x,y,12,C[5],.5*A)});
ringOut(p,u,C,{y:-34,r:50,sq:.6,c:6,d:.5});p.glow(0,-34,34,C[4],.4*env(u,.1,.8));});
export const meta = e.meta; export const draw = e.draw;
