import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Frost Shard", "Frost Shard - original skill effect for Runeforge Online", "ice", 1.2, (p,u,C)=>{const e=seg(u,0,.25),A=env(u,.05,.7);p.glow(0,-30,30+30*e,C[5],.6*(1-seg(u,.2,.9)));if(u<.2)star(p,0,-30,22*(1-u/.2)+3,WHITE,1,.8);
const cr=[[-18,0,34,7,-.25],[17,0,30,6,.3],[0,2,44,9,0],[-30,2,20,5,-.5],[30,2,22,5,.5],[-8,-1,26,5,-.1],[9,-1,24,5,.15]];cr.forEach(([x,y,h,w,l],i)=>{const q=ease.outBack?ease.outBack(seg(u,.06+i*.025,.3+i*.025)):seg(u,.06,.3),hh=h*q*(1-seg(u,.78,1));if(hh<1)return;p.poly([[x-w/2,y],[x+w/2,y],[x+l*hh+w*.15,y-hh],[x+l*hh-w*.15,y-hh]],C[4],A);p.poly([[x-w/6,y],[x+w/2,y],[x+l*hh+w*.15,y-hh]],C[6],A*.9);p.line(x-w/4,y,x+l*hh*.8,y-hh*.9,WHITE,A*.8)});
ringOut(p,u,C,{r:46,c:6,d:.04});for(let i=0;i<14;i++){const s=(u*1.2+rand(i,1))%1;p.dot((rand(i,2)-.5)*70,-70+s*70,i%2?WHITE:C[6],Math.sin(s*Math.PI)*A)}});
export const meta = e.meta; export const draw = e.draw;
