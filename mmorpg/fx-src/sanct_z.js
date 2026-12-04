import { mk, spark, star, eRing, crossG } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Sanctuary zone", "Sanctuary zone", "holy", 1.2, (p,u,C)=>{eRing(p,0,-4,62,62*.34,C[6],1,2);eRing(p,0,-4,50,50*.34,C[5],.8,1);for(let i=0;i<6;i++){const a=i*TAU/6,a2=a+TAU/6*2;p.line(Math.cos(a)*50,-4+Math.sin(a)*50*.34,Math.cos(a2)*50,-4+Math.sin(a2)*50*.34,C[5],.7)}p.glow(0,-4,56,C[3],.3);
for(let i=0;i<16;i++){const s=(u+rand(i,1))%1,a=rand(i,2)*TAU,r=rand(i,3)*52,x=Math.cos(a)*r,y0=-4+Math.sin(a)*r*.34,h=s*46;p.line(x,y0,x,y0-h,C[6],Math.sin(s*Math.PI)*.8);p.dot(x,y0-h,WHITE,Math.sin(s*Math.PI))}crossG(p,0,-30+Math.sin(u*TAU)*2,0,C[6],0);});
export const meta = { ...e.meta, size:[160,144], origin:[80,112], loop:true, bg:"dark" }; export const draw = e.draw;
