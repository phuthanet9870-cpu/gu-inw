import { mk, spark, star, eRing, crossG } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Barrier aura", "Barrier aura", "holy", 1.6, (p,u,C)=>{const R=40,a=.55+.2*Math.sin(u*TAU);p.glow(0,-34,R*1.2,C[3],.2);eRing(p,0,-34,R,R*1.08,C[6],a,1);eRing(p,0,-34,R-2,R*1.08-2,C[4],a*.6,1);for(let i=0;i<8;i++){const an=u*TAU+i*TAU/8,ph=Math.sin(an);p.dot(Math.cos(an)*R,-34+Math.sin(an)*R*1.08,WHITE,.8)}const sw=(u*2)%1;for(let i=0;i<20;i++){const an=-1.2+i*.06+sw*6;p.dot(Math.cos(an)*R*.96,-34+Math.sin(an)*R*1.03,C[7],.5*(1-i/20))}});
export const meta = { ...e.meta, size:[160,144], origin:[80,112], loop:true, bg:"dark" }; export const draw = e.draw;
