import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Kyrie Eleison", "Kyrie Eleison - original skill effect for Runeforge Online", "holy", 1.5, (p,u,C)=>{const e=ease.outBack?ease.outBack(seg(u,0,.28)):seg(u,0,.28),g=env(u,.2,.78),R=42*Math.min(1.1,e);
p.glow(0,-34,R*1.3,C[3],.35*g);for(let k=0;k<3;k++){eRing(p,0,-34,R-k*1.4,R*1.08-k*1.4,[C[7],C[6],C[4]][k],g*(1-k*.2),1)}
for(let i=0;i<6;i++){const a0=i*TAU/6+u*1.2;for(let j=0;j<2;j++){const a=a0+(j?.5:0),rr=R*(j?.62:.9);p.line(Math.cos(a0)*R*.3,-34+Math.sin(a0)*R*.3*1.08,Math.cos(a)*rr,-34+Math.sin(a)*rr*1.08,C[5],g*.6)}}
for(let i=0;i<14;i++){const an=i*TAU/14+u*2,rr=R*(.5+.5*rand(i,1));p.dot(Math.cos(an)*rr,-34+Math.sin(an)*rr*1.08,WHITE,g*(.4+.6*Math.sin(u*14+i)**2))}
star(p,0,-34,10*g+2,C[7],g,u*2);ringOut(p,u,C,{r:36,c:6,d:.05});});
export const meta = e.meta; export const draw = e.draw;
