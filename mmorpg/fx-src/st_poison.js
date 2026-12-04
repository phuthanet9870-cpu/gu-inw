import { mk, spark, star, eRing, crossG } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Poison bubbles", "Poison bubbles", "poison", 1, (p,u,C)=>{for(let i=0;i<5;i++){const s=(u+i/5)%1,x=Math.sin(i*2.4+s*4)*10,y=-s*34,r=2+s*2.2;eRing(p,x,y,r,r,C[6],Math.sin(s*Math.PI),1);p.dot(x-r*.4,y-r*.4,WHITE,Math.sin(s*Math.PI)*.9)}p.glow(0,-10,16,C[3],.3);});
export const meta = { ...e.meta, size:[64,64], origin:[32,48], loop:true, bg:"dark" }; export const draw = e.draw;
