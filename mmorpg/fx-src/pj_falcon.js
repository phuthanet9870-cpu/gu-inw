import { mk, spark, star, eRing } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Falcon projectile", "Falcon projectile", "wood", 0.45, (p,u,C)=>{const w=Math.sin(u*TAU*2)*9;p.poly([[2,0],[-4,-8-w],[-16,-12-w],[-8,-1]],C[5],1);p.poly([[2,0],[-4,8+w],[-16,12+w],[-8,1]],C[4],1);p.poly([[-12,-3],[8,-3],[18,0],[8,3],[-12,3]],C[6],1);p.tri(-12,-3,-24,-5,-24,5,C[4],1);p.tri(18,0,12,-2,12,2,C[7],1);p.disc(10,-1,1.5,C[0],1);p.glow(0,0,18,C[5],.3);});
export const meta = { ...e.meta, size:[64,32], origin:[32,16], loop:true, bg:"dark" }; export const draw = e.draw;
