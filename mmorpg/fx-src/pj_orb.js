import { mk, spark, star, eRing } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Orb projectile", "Orb projectile", "arcane", 0.5, (p,u,C)=>{p.glow(0,0,18,C[5],.6);p.disc(0,0,7,C[5],1);p.disc(0,0,4.6,C[6],1);p.disc(-1,-1,2.2,WHITE,1);for(let i=0;i<3;i++){const a=u*TAU+i*2.1;p.disc(Math.cos(a)*11,Math.sin(a)*8,1.8,C[7],1)}for(let i=1;i<9;i++)p.dot(-i*2.6,(rand(i,Math.floor(u*9))-.5)*6,C[6],.8-i*.08);});
export const meta = { ...e.meta, size:[64,32], origin:[32,16], loop:true, bg:"dark" }; export const draw = e.draw;
