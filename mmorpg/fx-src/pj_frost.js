import { mk, spark, star, eRing } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Frost projectile", "Frost projectile", "ice", 0.5, (p,u,C)=>{p.glow(6,0,13,C[5],.6);for(let i=1;i<12;i++)p.dot(6-i*1.8+(rand(i,Math.floor(u*8))-.5)*3,(rand(i,2)-.5)*5,i%2?WHITE:C[6],1-i/13);p.poly([[-8,0],[4,-4],[16,0],[4,4]],C[4],1);p.poly([[-8,0],[4,-4],[16,0]],C[6],1);p.line(-6,0,15,0,WHITE,1);});
export const meta = { ...e.meta, size:[64,32], origin:[32,16], loop:true, bg:"dark" }; export const draw = e.draw;
