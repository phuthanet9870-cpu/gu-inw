import { mk, spark, star, eRing } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Arrow projectile", "Arrow projectile", "wood", 0.4, (p,u,C)=>{p.line(-22,0,12,0,C[5],1);p.line(-22,-1,12,-1,C[6],.7);p.tri(12,-4,12,4,22,0,WHITE,1);p.tri(-22,0,-27,-5,-18,0,C[6],1);p.tri(-22,0,-27,5,-18,0,C[6],1);p.glow(18,0,8,C[7],.5);for(let i=0;i<5;i++)p.dot(-28-i*3,(rand(i,3)-.5)*3,C[6],.6-i*.1);});
export const meta = { ...e.meta, size:[64,32], origin:[32,16], loop:true, bg:"dark" }; export const draw = e.draw;
