import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Sweeping Strike", "Sweeping Strike - original skill effect for Runeforge Online", "metal", 0.9, (p,u,C)=>{const e=seg(u,.04,.5),A=1-seg(u,.5,1);const R=66,sq=.42,y0=-24;
for(let k=0;k<3;k++){const rr=R-k*7;const head=-1.6+TAU*1.05*e;for(let i=0;i<46;i++){const q=i/46,an=head-q*3.6;if(head-q*3.6<-1.6)continue;const th=(1-q)*(5-k*1.2)+.6;for(let t=-th;t<=th;t+=.7){const x=Math.cos(an)*(rr+t),y=y0+Math.sin(an)*(rr+t)*sq;const front=Math.sin(an)>0;p.dot(x,y-(k*2),q<.18?WHITE:q<.5?C[7-k]:C[5-k],A*(1-q*.85))}}}
const an=-1.6+TAU*1.05*e;if(e>0&&e<1){spark(p,Math.cos(an)*R,y0+Math.sin(an)*R*sq,8,WHITE,1);p.glow(Math.cos(an)*R,y0+Math.sin(an)*R*sq,14,C[6],.6)}
for(let i=0;i<14;i++){const a=rand(i,1)*TAU,d=R*(.5+.6*rand(i,2))*ease.outCubic(e);p.dot(Math.cos(a)*d,y0+Math.sin(a)*d*sq,i%2?C[6]:WHITE,A)}ringOut(p,u,C,{y:-4,r:R+6,sq,c:5,d:.3,w:2});});
export const meta = e.meta; export const draw = e.draw;
