import { mk, spark, star, eRing, crossG } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Stun stars", "Stun stars", "holy", 0.8, (p,u,C)=>{for(let i=0;i<3;i++){const a=u*TAU+i*TAU/3;star(p,Math.cos(a)*14,Math.sin(a)*4-14,5,C[6],.95,u*TAU*2)}});
export const meta = { ...e.meta, size:[64,64], origin:[32,48], loop:true, bg:"dark" }; export const draw = e.draw;
