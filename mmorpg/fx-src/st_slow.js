import { mk, spark, star, eRing, crossG } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Slow chill", "Slow chill", "ice", 1, (p,u,C)=>{for(let i=0;i<5;i++){const s=(u+i/5)%1,x=Math.sin(i*3.1)*14,y=-s*34+4;spark(p,x,y,3,i%2?WHITE:C[6],Math.sin(s*Math.PI))}eRing(p,0,2,16,5,C[5],.6,1);p.glow(0,-6,16,C[3],.2);});
export const meta = { ...e.meta, size:[64,64], origin:[32,48], loop:true, bg:"dark" }; export const draw = e.draw;
