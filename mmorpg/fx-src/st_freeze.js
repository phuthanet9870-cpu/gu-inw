import { mk, spark, star, eRing, crossG } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk("Frozen block", "Frozen block", "ice", 1, (p,u,C)=>{const sh=.55+.15*Math.sin(u*TAU);p.poly([[-16,-4],[-12,-30],[0,-40],[12,-30],[16,-4],[8,0],[-8,0]],C[4],.5);p.poly([[-12,-26],[0,-36],[8,-30],[-4,-6]],C[6],.4);eRing(p,0,-4,16,5,C[6],.8,1);p.line(-8,-30,-2,-10,WHITE,.8);spark(p,-6+((u*2)%1)*14,-26+((u*2)%1)*10,4,WHITE,Math.sin(((u*2)%1)*Math.PI));for(let i=0;i<4;i++)p.dot(-14+i*9,-36+(u+i*.25)%1*8,WHITE,.7)});
export const meta = { ...e.meta, size:[64,64], origin:[32,52], loop:true, bg:"dark" }; export const draw = e.draw;
