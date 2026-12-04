import { mk, spark, star, eRing } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Gale projectile", "Gale projectile", "cyber", 0.4, (p,u,C)=>{const f=Math.floor(u*16);let x=-26,y=0;p.glow(0,0,18,C[5],.5);for(let s=0;s<8;s++){const nx=x+7,ny=(rand(s,f)-.5)*12*(s>0&&s<7?1:0);p.line(x,y,nx,ny,C[6],1);p.line(x,y+1,nx,ny+1,WHITE,.8);x=nx;y=ny}p.glow(x,y,8,WHITE,.8);spark(p,x,y,5,WHITE,1);});
export const meta = { ...e.meta, size:[64,32], origin:[32,16], loop:true, bg:"dark" }; export const draw = e.draw;
