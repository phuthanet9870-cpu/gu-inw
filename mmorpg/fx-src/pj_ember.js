import { mk, spark, star, eRing } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Ember projectile", "Ember projectile", "fire", 0.5, (p,u,C)=>{p.glow(8,0,14,C[4],.7);for(let i=1;i<14;i++){const w=Math.sin(u*TAU*3+i)*1.5;p.disc(8-i*1.7,w,5.5-i*.38,C[2+(i%4)],.8-i*.05)}p.disc(8,0,5.5,C[6],1);p.disc(9,0,3,C[7],1);p.disc(9,0,1.4,WHITE,1);});
export const meta = { ...e.meta, size:[64,32], origin:[32,16], loop:true, bg:"dark" }; export const draw = e.draw;
