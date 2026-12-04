import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk("Blitz Beat", "Blitz Beat - original skill effect for Runeforge Online", "wood", 1.1, (p,u,C)=>{const e=seg(u,0,.5),x=-70+70*ease.outCubic(e),y=-130+98*ease.inQuad(e);for(let i=1;i<14;i++){const q=Math.max(0,e-i*.025);p.disc(-70+70*ease.outCubic(q)-1,-130+98*ease.inQuad(q),4-i*.25,C[2+(i%4)],.7-i*.04)}
if(e<1){const w=Math.sin(u*60)*5;p.poly([[x-16,y-6+w],[x-3,y],[x-14,y-14+w]],C[5],1);p.poly([[x+16,y-6+w],[x+3,y],[x+14,y-14+w]],C[5],1);p.poly([[x-5,y-3],[x+5,y-3],[x,y+11]],C[6],1);p.disc(x,y-4,3.4,C[7],1);p.dot(x+1,y-5,C[1],1);p.glow(x,y,18,C[6],.5)}
impact(p,u,C,{t0:.5,r:40,c:6,y:-30});for(let i=0;i<6;i++){const s=seg(u,.5,1),a=i*1.05;p.tri(Math.cos(a)*30*s,-30+Math.sin(a)*24*s-4,Math.cos(a)*30*s+3,-30+Math.sin(a)*24*s,Math.cos(a)*30*s-3,-30+Math.sin(a)*24*s+4,C[6],(1-s))}});
export const meta = e.meta; export const draw = e.draw;
