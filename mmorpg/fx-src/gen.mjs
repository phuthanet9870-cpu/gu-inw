import { writeFileSync } from "node:fs";
const D = "/home/user/patch-gg/pixelfx/src/fx/skills/";
// id: [name, palette, duration, body]
const S = {
mend:["Mend","heal",1.0,`rune(p,u,C,{r:30,c:4,n:5});motes(p,u,C,{n:14,spread:24,h:70,c:6});const g=env(u,.15,.6);heart(p,0,-34-12*u,7,C[5],g);p.glow(0,-30,28,C[4],.4*g);`],
heal:["Heal","heal",1.2,`column(p,u,C,{w:20,h:130,c:5});rune(p,u,C,{r:46,c:4});ringOut(p,u,C,{r:52,c:6});motes(p,u,C,{n:22,spread:30,h:100,c:7});crossG(p,0,-40-14*u,9,WHITE,env(u,.15,.6));`],
cure:["Cure","cyber",1.0,`for(let k=0;k<3;k++){const s=(u*1.4+k/3)%1;eRing(p,0,-6-s*70,22-s*8,6,C[6],Math.sin(s*Math.PI)*env(u,.1,.7));}motes(p,u,C,{n:16,spread:20,h:80,c:7});p.glow(0,-30,34,C[4],.35*env(u));`],
bless:["Blessing","holy",1.2,`rays(p,u,C,{n:16,y:-30,r1:60,spin:u});p.glow(0,-30,40,C[6],.6*env(u));for(let i=0;i<4;i++){const an=i*TAU/4+u*3;p.dot(Math.cos(an)*34,-30+Math.sin(an)*34,WHITE,env(u));p.glow(Math.cos(an)*34,-30+Math.sin(an)*34,6,C[5],.6*env(u));}motes(p,u,C,{n:12,spread:34,h:90});`],
agiup:["Increase AGI","leaf",1.0,`for(let k=0;k<4;k++){const s=(u*1.6+k/4)%1,x=-18+k*12;p.line(x,-s*96,x,-s*96-18,C[6],Math.sin(s*Math.PI)*env(u,.1,.75));p.line(x+1,-s*96,x+1,-s*96-12,WHITE,Math.sin(s*Math.PI)*env(u,.1,.75)*.8);}ringOut(p,u,C,{r:34,c:5});motes(p,u,C,{n:14,spread:24,h:70,c:6});`],
kyrie:["Kyrie Eleison","holy",1.4,`const e=seg(u,0,.25),g=env(u,.2,.75);for(let i=0;i<24;i++){const a0=(i*TAU)/24,a1=((i+1)*TAU)/24;p.arc(0,-34,40*e,3,a0,a1,i%2?C[6]:C[5],g*.8);}p.glow(0,-34,50,C[5],.28*g);for(let i=0;i<8;i++){const an=i*TAU/8+u*2;p.dot(Math.cos(an)*44*e,-34+Math.sin(an)*44*e,WHITE,g);}`],
sanct:["Sanctuary","holy",1.6,`rune(p,u,C,{r:62,n:8,c:5,sq:.34});rune(p,u,C,{r:40,n:5,c:6,sq:.34,spin:-1});for(let k=0;k<8;k++){const x=-50+k*14,s=(u*1.1+k*.13)%1;p.line(x,-2,x,-2-s*50,C[6],Math.sin(s*Math.PI)*env(u,.15,.8));}motes(p,u,C,{n:20,spread:56,h:70,y:-4});`],
holyburst:["Holy Burst","holy",1.0,`p.glow(0,-32,16+70*ease.outCubic(seg(u,0,.4)),C[6],.8*(1-seg(u,.3,1)));rays(p,u,C,{n:14,y:-32,r1:72,c:6,spin:u});ringOut(p,u,C,{y:-32,r:56,sq:1,c:6,w:3});`],
smite:["Smite","holy",1.0,`column(p,u,C,{w:12,h:150,c:6});if(u>.15)p.glow(0,-4,22+30*seg(u,.15,.5),WHITE,.7*(1-seg(u,.45,1)));impact(p,u,C,{t0:.15,r:48});`],
crush:["Crushing Blow","stone",.8,`slashArc(p,u,C,{r:40,y:-34,a0:-2.6,a1:.4,w:9,c:6});impact(p,u,C,{t0:.35,r:36,c:5,y:-6});`],
taunt:["Provoke","blood",1.0,`for(let k=0;k<3;k++){ringOut(p,u,C,{y:-34,r:50,sq:1,c:5,d:k*.12,w:2});}const g=env(u,.1,.6);p.rect(-2,-62-4*Math.sin(u*20),4,14,C[6],g);p.disc(0,-44,2.2,C[6],g);p.glow(0,-34,34,C[4],.4*g);`],
shock:["Shockwave","fire",1.0,`impact(p,u,C,{t0:.05,r:72,c:6});ringOut(p,u,C,{r:80,c:5,d:.12,w:3});for(let i=-5;i<=5;i++){const e=seg(u,.1,.5);p.line(i*9*e,0,i*10*e+rand(i,2)*8,-16*e*rand(i,5),C[4],(1-seg(u,.5,1)));}`],
sweep:["Sweep","metal",.9,`slashArc(p,u,C,{r:50,y:-30,a0:-3.1,a1:.1,w:8,c:6});slashArc(p,u,C,{r:38,y:-26,a0:-3.0,a1:0,w:5,c:5,flip:1});`],
aurab:["Aura Blade","electric",1.4,`const g=env(u,.15,.75);for(let i=0;i<7;i++){const x=-24+i*8,h=(28+rand(i,1)*24)*g,w=Math.sin(u*14+i);p.line(x,0,x+w*2,-h,C[5],g);p.line(x+1,0,x+1+w*2,-h*.8,WHITE,g*.8);}p.glow(0,-24,44,C[4],.4*g);orbit(p,u,C,{n:3,r:30,y:-20,c:6});`],
quick:["Quicken","volt",1.0,`for(let k=0;k<5;k++){const s=(u*2+k*.21)%1,x=-30+k*15;p.line(x,-s*90,x-4,-s*90-26,C[5],Math.sin(s*Math.PI)*env(u,.1,.8));}ringOut(p,u,C,{r:40,c:6});p.glow(0,-30,30,C[4],.3*env(u));`],
adrenaline:["Adrenaline","blood",1.0,`const b=1+.15*Math.sin(u*TAU*3),g=env(u,.1,.75);p.glow(0,-32,42*b,C[4],.5*g);heart(p,0,-34,13*b,C[5],g*.9);heart(p,0,-34,7*b,C[7],g);ringOut(p,u,C,{y:-34,r:50,sq:1,c:5});motes(p,u,C,{n:12,spread:20,h:70,c:6});`],
coinstrike:["Mammonite","gold",.9,`const e=seg(u,0,.5);for(let i=0;i<9;i++){const an=i*TAU/9+.3,d=60*ease.outCubic(e)*(.5+rand(i,2)*.5);const x=Math.cos(an)*d,y=-30+Math.sin(an)*d*.8,w=Math.abs(Math.cos(u*16+i));p.ellipse(x,y,5*w+1,5,C[5],1-seg(u,.55,1));p.dot(x,y,WHITE,(1-seg(u,.55,1)));}p.glow(0,-30,30+30*e,C[5],.6*(1-e));`],
hammerfall:["Hammer Fall","metal",1.0,`const e=seg(u,0,.35);if(e<1){const y=-140+130*e*e;p.rect(-14,y-12,28,18,C[5],1);p.rect(-14,y-12,28,4,WHITE,.9);p.rect(-3,y+6,6,36,C[3],1);}impact(p,u,C,{t0:.35,r:60,c:6});for(let i=0;i<5;i++){const s=seg(u,.35,.9);p.dot((rand(i,1)-.5)*70*s,-30-rand(i,2)*30*Math.sin(s*3)+10*s*s*10,C[7],1-s);p.dot((rand(i,3)-.5)*60*s,-20-rand(i,4)*20*Math.sin(s*3)+20*s*s*10,C[5],1-s);}`],
sonic:["Sonic Blow","arcane",.9,`for(let i=0;i<5;i++){const e=seg(u,i*.1,i*.1+.25),a=-.5+i*.3,x=Math.cos(a)*40*(i%2?-1:1),y=-34+(i-2)*8;if(e>0&&e<1)p.line(x-18,y-10,x+18,y+10,i%2?WHITE:C[6],1-e);}ringOut(p,u,C,{y:-34,r:44,sq:.55,c:6,d:.25});p.glow(0,-34,40,C[4],.4*env(u));`],
envenom:["Envenom","poison",1.0,`for(let k=0;k<3;k++){const x=-24+k*24,e=seg(u,k*.08,.4+k*.08);const y=-130+120*e;if(e<1){p.line(x,y,x,y+22,C[6],1);p.disc(x,y+24,2,C[7],1);}else eRing(p,x,0,10*seg(u,.45,.8),3,C[5],1-seg(u,.6,1));}motes(p,u,C,{n:14,spread:30,h:50,y:-4,c:5});p.glow(0,-4,40,C[3],.35*env(u,.3,.7));`],
volley:["Arrow Volley","wood",.9,`for(let k=0;k<6;k++){const e=seg(u,k*.05,k*.05+.45);if(e<=0||e>=1)continue;const x=-34+k*14,y=-150+146*ease.inQuad?-150+146*e*e:0;p.line(x-3,y-22,x,y,C[6],1);p.tri(x-3,y,x+3,y,x,y+6,WHITE,1);if(e>.9)p.dot(x,0,C[7],1);}ringOut(p,u,C,{r:44,c:5,d:.45});`],
rain:["Arrow Rain","leaf",1.5,`rune(p,u,C,{r:62,n:6,c:4,sq:.34});for(let i=0;i<28;i++){const s=(u*2.2+rand(i,1))%1,x=(rand(i,2)-.5)*110,y=-4-(.7-Math.min(.7,s))*150;if(s<.7)p.line(x,y-16,x,y,C[6],env(u,.1,.85));else p.dot(x,-4,C[7],(1-(s-.7)/.3)*env(u,.1,.85));}`],
focus:["Concentration","holy",1.0,`for(let i=0;i<3;i++){const e=1-ease.outCubic(seg(u,i*.06,.7));eRing(p,0,-34,70*e+8,70*e+8,C[4+(i%2)],env(u,.2,.7),2);}p.glow(0,-34,24,C[6],.5*env(u));p.disc(0,-34,2,WHITE,env(u));`],
falcon:["Blitz Beat","wood",1.0,`const e=seg(u,0,.5),x=-60+60*e,y=-120+90*e;for(let i=1;i<10;i++){p.disc(x-i*5*(1-.2),y-i*4*(1-.3)-0,3-i*.25,C[3+(i%3)],.7-i*.06);}if(e<1){p.tri(x-10,y,x+10,y,x,y+10,C[6],1);p.tri(x-14,y-4,x-2,y,x-8,y-12,C[5],1);p.tri(x+14,y-4,x+2,y,x+8,y-12,C[5],1);}impact(p,u,C,{t0:.5,r:34,c:6,y:-26});`],
sharparrow:["Sharp Shooting","metal",.9,`const e=seg(u,0,.3);if(e<1){const x=-80+80*e;p.line(x-40,-34,x,-34,C[5],1);p.line(x-40,-35,x,-35,WHITE,.9);p.tri(x,-38,x,-30,x+10,-34,WHITE,1);p.glow(x,-34,12,C[6],.7);}impact(p,u,C,{t0:.3,r:30,c:6,y:-34});for(let i=0;i<6;i++){const s=seg(u,.3,.9);p.line(0,-34,(rand(i,1)-.5)*80*s,-34+(rand(i,2)-.5)*80*s,C[6],(1-s));}`],
ember:["Fire Bolt","fire",.9,`const e=seg(u,0,.4);if(e<1){const y=-140+120*e*e,x=-30*(1-e);for(let i=1;i<14;i++)p.disc(x+i*1.6,y-i*3.4,4-i*.27,C[2+(i%4)],.8-i*.05);p.disc(x,y,5,C[6],1);p.disc(x,y,2.5,WHITE,1);p.glow(x,y,16,C[5],.6);}impact(p,u,C,{t0:.4,r:52,c:6,y:-4});for(let i=0;i<7;i++){const s=seg(u,.4,1),x=(i-3)*8,h=(24+rand(i,1)*22)*Math.sin(s*Math.PI);p.line(x,0,x+Math.sin(u*30+i)*2,-h,C[5],1);p.line(x,0,x,-h*.6,C[7],1);}`],
frost:["Cold Bolt","ice",.9,`const e=seg(u,0,.35);for(let i=0;i<5;i++){const x=(i-2)*12;const y=-140+130*e;if(e<1&&i%2==0){shard(p,x,y,Math.PI/2,18,3,C[6],1);}}ringOut(p,u,C,{r:44,c:6,d:.3});const s=seg(u,.35,.9);for(let i=0;i<9;i++){const an=-Math.PI/2+(i-4)*.32,L=(i%2?22:36)*ease.outCubic(s);if(s>0)shard(p,Math.cos(an)*6,0,an,L,4,C[i%2?5:6],env(u,.01,.8));}p.glow(0,-6,30,C[4],.4*(1-seg(u,.5,1)));`],
gale:["Lightning Bolt","electric",.9,`bolt(p,u,C,{x:-26,seed:1});bolt(p,u,C,{x:0,t0:.15,t1:.4,seed:2});bolt(p,u,C,{x:26,t0:.25,t1:.5,seed:3});impact(p,u,C,{t0:.2,r:58,c:6,y:-2});`],
pulse:["Soul Strike","arcane",1.0,`for(let i=0;i<5;i++){const e=seg(u,i*.1,i*.1+.4),a=-1.2+i*.6;if(e>0&&e<1){const x=Math.cos(a)*60*e-30*(1-e)*0,y=-34-40*Math.sin(a)*e+0;p.disc(60*e*(i%2?1:-1)+0,-40-(i-2)*6,3,C[6],1);p.glow(60*e*(i%2?1:-1),-40-(i-2)*6,10,C[5],.6);}}p.glow(0,-34,18+40*seg(u,.4,.7),C[5],.6*(1-seg(u,.6,1)));ringOut(p,u,C,{y:-34,r:50,sq:1,c:6,d:.4});`],
meteor:["Meteor Storm","fire",1.6,`for(let k=0;k<3;k++){const e=fall(p,u,C,{x:-34+k*34,c:6,size:7,t0:k*.18,t1:k*.18+.4,from:-170,y:-6,trail:16});impact(p,u,C,{t0:k*.18+.4,r:46,c:6,y:-4+k*0});}`],
thunder:["Thunder Storm","electric",1.5,`for(let k=0;k<4;k++){bolt(p,u,C,{x:-48+k*32,t0:k*.18,t1:k*.18+.2,seed:k+3});impact(p,u,C,{t0:k*.18+.1,r:34,c:6,y:-2});}p.glow(0,-100,70,C[3],.25*env(u,.1,.8));`],
blizzard:["Storm Gust","ice",1.6,`rune(p,u,C,{r:62,n:6,c:5,sq:.34});for(let i=0;i<36;i++){const s=(u*1.6+rand(i,1))%1,x=(rand(i,2)-.5)*120+s*20,y=-4-(1-s)*130;p.dot(x,y,i%4?C[6]:WHITE,Math.sin(s*Math.PI)*env(u,.1,.85));if(i%5==0)shard(p,x,y,Math.PI/2,7,2,C[5],Math.sin(s*Math.PI)*env(u,.1,.85));}p.glow(0,-30,60,C[3],.2*env(u));`],
hide:["Hiding","shadow",.9,`for(let i=0;i<10;i++){const an=i*TAU/10+rand(i,1),e=ease.outCubic(seg(u,0,.7)),d=e*(14+rand(i,2)*26);p.disc(Math.cos(an)*d,-30+Math.sin(an)*d*.7-e*10,5+4*e,C[2+(i%3)],.7*(1-seg(u,.5,1)));}eRing(p,0,0,28*(1-seg(u,.3,1)),7*(1-seg(u,.3,1)),C[5],.9,2);`],
cloakb:["Cloaking","shadow",1.2,`const g=env(u,.3,.7);for(let k=0;k<3;k++){eRing(p,0,-30,26+k*8+4*Math.sin(u*9+k),38+k*3,C[3+k],g,2);}for(let i=0;i<12;i++){const s=(u*1.2+rand(i,1))%1;p.dot((rand(i,2)-.5)*50,-60+s*58,C[6],Math.sin(s*Math.PI)*g);}p.glow(0,-30,40,C[4],.3*g);`],

kyrie:["Kyrie Eleison","holy",1.5,`const e=ease.outBack?ease.outBack(seg(u,0,.28)):seg(u,0,.28),g=env(u,.2,.78),R=42*Math.min(1.1,e);
p.glow(0,-34,R*1.3,C[3],.35*g);for(let k=0;k<3;k++){eRing(p,0,-34,R-k*1.4,R*1.08-k*1.4,[C[7],C[6],C[4]][k],g*(1-k*.2),1)}
for(let i=0;i<6;i++){const a0=i*TAU/6+u*1.2;for(let j=0;j<2;j++){const a=a0+(j?.5:0),rr=R*(j?.62:.9);p.line(Math.cos(a0)*R*.3,-34+Math.sin(a0)*R*.3*1.08,Math.cos(a)*rr,-34+Math.sin(a)*rr*1.08,C[5],g*.6)}}
for(let i=0;i<14;i++){const an=i*TAU/14+u*2,rr=R*(.5+.5*rand(i,1));p.dot(Math.cos(an)*rr,-34+Math.sin(an)*rr*1.08,WHITE,g*(.4+.6*Math.sin(u*14+i)**2))}
star(p,0,-34,10*g+2,C[7],g,u*2);ringOut(p,u,C,{r:36,c:6,d:.05});`],
crush:["Crushing Blow","stone",.9,`slashArc(p,u,C,{r:44,y:-32,a0:-2.7,a1:.5,w:11,c:6});const t=seg(u,.32,.9);if(t>0){p.glow(34,-6,28*(1-t)+10,C[6],.8*(1-t));if(t<.4)star(p,34,-8,22*(1-t/.4)+3,WHITE,1,.4);for(let i=0;i<7;i++){const a=-Math.PI*(.1+.8*rand(i,1)),s=40*rand(i,2)+14;p.rect(34+Math.cos(a)*s*t*1.4,-6+Math.sin(a)*s*t+80*t*t,3,3,i%2?C[5]:C[7],1-t)}}ringOut(p,u,C,{y:-4,r:52,c:5,d:.34});`],
sweep:["Sweep","metal",1.0,`slashArc(p,u,C,{r:56,y:-30,a0:-3.2,a1:.1,w:10,c:6});slashArc(p,u,C,{r:40,y:-26,a0:-3.0,a1:0,w:6,c:5});slashArc(p,u,C,{r:70,y:-34,a0:-3.1,a1:-.1,w:4,c:7});for(let i=0;i<5;i++){const q=seg(u,.1+i*.05,.45);spark(p,Math.cos(-3.1+3.2*q)*56,-30+Math.sin(-3.1+3.2*q)*56,5*(1-seg(u,.4,.9)),WHITE,q>0&&q<1?1:0)}`],
taunt:["Provoke","blood",1.1,`for(let k=0;k<3;k++)ringOut(p,u,C,{y:-34,r:54,sq:1,c:5,d:k*.13,w:2});const g=env(u,.1,.6),pp=1+.25*Math.sin(u*40);p.glow(0,-34,30,C[4],.5*g);
p.tri(-8,-64,8,-64,0,-34,C[5],g);p.tri(-4,-62,4,-62,0,-42,C[7],g);p.disc(0,-27,3.6*pp,C[5],g);p.disc(0,-27,1.8,WHITE,g);
for(let i=0;i<8;i++){const a=i*TAU/8+u*3,d=30+14*Math.sin(u*10+i);p.line(Math.cos(a)*d,-34+Math.sin(a)*d,Math.cos(a)*(d+9),-34+Math.sin(a)*(d+9),C[6],g*.7)}`],
shock:["Shockwave","fire",1.1,`p.glow(0,-14,70*seg(u,0,.3),C[5],.8*(1-seg(u,.2,.8)));impact(p,u,C,{t0:.04,r:78,c:6});ringOut(p,u,C,{r:90,c:5,d:.1,w:4});ringOut(p,u,C,{r:60,c:6,d:.18,w:2});
for(let i=-6;i<=6;i++){const e=seg(u,.08+Math.abs(i)*.012,.5),h=(10+rand(i,5)*18)*Math.sin(e*Math.PI);for(let j=0;j<h;j++)p.dot(i*11*ease.outCubic(seg(u,.05,.5))+(rand(i,j)-.5)*4,-j,j>h*.7?C[7]:C[4+(j%2)],1-seg(u,.6,1))}`],
sonic:["Sonic Blow","arcane",1.0,`const seq=[[-26,-46,26,-22],[26,-46,-26,-22],[-30,-34,30,-34],[0,-56,0,-12],[-24,-24,24,-46]];seq.forEach((s,i)=>{const e=seg(u,i*.11,i*.11+.2),A=1-seg(u,i*.11+.15,i*.11+.5);if(e<=0||A<=0)return;const x=s[0]+(s[2]-s[0])*e,y=s[1]+(s[3]-s[1])*e;p.beam(s[0],s[1],x,y,3*A+1,C[5],A);p.line(s[0],s[1],x,y,WHITE,A);spark(p,x,y,8*A,C[6],A);p.glow(x,y,12,C[5],.5*A)});
ringOut(p,u,C,{y:-34,r:50,sq:.6,c:6,d:.5});p.glow(0,-34,34,C[4],.4*env(u,.1,.8));`],
pulse:["Soul Strike","arcane",1.1,`for(let i=0;i<5;i++){const e=seg(u,i*.09,i*.09+.45);if(e<=0)continue;const sx=(i-2)*10,x=sx+(i%2?1:-1)*0,tx=0,ty=-42-(i-2)*3;const ex=ease.outCubic(e),X=sx*(1-ex)+ (i-2)*22*Math.sin(e*3)*(1-e)+(tx)*ex+ (i-2)*5,Y=-40-(1-ex)*(30+i*6)*-0.0+(-70+ (e*70))*0+(-70*(1-ex))+ty*ex*0;
 if(e<1){for(let k=1;k<8;k++){const q=Math.max(0,e-k*.04),eq=ease.outCubic(q);p.disc(sx*(1-eq)+(i-2)*22*Math.sin(q*3)*(1-q)+(i-2)*5*eq,-70*(1-eq)+ty*eq*0-40*eq,2.6-k*.28,C[3+(k%3)],.7)}p.disc(X,Y-40*ex,3,C[6],1);p.glow(X,Y-40*ex,10,C[5],.7)}}
const f=seg(u,.45,.8);p.glow(0,-40,18+34*ease.outCubic(f),C[5],.7*(1-f));if(f>0&&f<.5)star(p,0,-40,24*(1-f*2)+4,WHITE,1,u*4);ringOut(p,u,C,{y:-40,r:56,sq:1,c:6,d:.45});`],
focus:["Concentration","holy",1.1,`const g=env(u,.2,.7);for(let i=0;i<3;i++){const e=1-ease.outCubic(seg(u,i*.08,.7));eRing(p,0,-34,70*e+10,70*e+10,C[5+(i%2)],g,2);eRing(p,0,-34,70*e+8,70*e+8,C[3],g*.6,1)}
for(let i=0;i<8;i++){const a=i*TAU/8,e=1-ease.outCubic(seg(u,.05,.7));p.line(Math.cos(a)*(80*e+12),-34+Math.sin(a)*(80*e+12),Math.cos(a)*(80*e+24),-34+Math.sin(a)*(80*e+24),C[6],g*.8)}
p.glow(0,-34,26,C[5],.5*g);star(p,0,-34,12*g+2,WHITE,g,u*3);p.disc(0,-34,2.5,WHITE,g);`],
quick:["Quicken","volt",1.0,`const g=env(u,.1,.8);for(let k=0;k<7;k++){const s=(u*2.2+k*.17)%1,x=-34+k*11,L=18+rand(k,2)*14,y=-s*100+8;p.beam(x,y,x-3,y-L,1.6,C[4],Math.sin(s*Math.PI)*g);p.line(x,y,x-3,y-L,WHITE,Math.sin(s*Math.PI)*g)}
ringOut(p,u,C,{r:42,c:6});p.glow(0,-30,34,C[4],.35*g);for(let i=0;i<3;i++){const s=(u*1.5+i/3)%1;p.glow(-20+i*20,-8-s*40,8,C[6],.6*Math.sin(s*Math.PI)*g)}`],
cure:["Cure","cyber",1.1,`const g=env(u,.1,.75);for(let k=0;k<4;k++){const s=(u*1.3+k/4)%1;eRing(p,0,-4-s*76,24-s*6,7,C[6],Math.sin(s*Math.PI)*g,2);eRing(p,0,-4-s*76,24-s*6,7,WHITE,Math.sin(s*Math.PI)*g*.5,1)}
for(let i=0;i<16;i++){const s=(u*1.1+rand(i,1))%1,a=s*9+i;p.dot(Math.cos(a)*(22-s*8),-4-s*80,i%3?C[6]:WHITE,Math.sin(s*Math.PI)*g)}p.glow(0,-34,40,C[4],.35*g);crossG(p,0,-38-10*u,6,WHITE,g*.9);ringOut(p,u,C,{r:36,c:5});`],
hide:["Hiding","shadow",1.0,`for(let i=0;i<14;i++){const an=i*TAU/14+rand(i,1),e=ease.outCubic(seg(u,0,.7)),d=e*(12+rand(i,2)*30),r=5+6*e;p.disc(Math.cos(an)*d,-30+Math.sin(an)*d*.7-e*10,r,C[1+(i%3)],.75*(1-seg(u,.5,1)));p.disc(Math.cos(an)*d-1,-31+Math.sin(an)*d*.7-e*10,r*.5,C[4],.5*(1-seg(u,.5,1)))}
eRing(p,0,0,30*(1-seg(u,.3,1)),8*(1-seg(u,.3,1)),C[6],.9,2);for(let i=0;i<10;i++){const s=seg(u,.2,1);p.dot((rand(i,3)-.5)*36,-4-s*50*rand(i,4),C[7],(1-s))}`],
cloakb:["Cloaking","shadow",1.3,`const g=env(u,.3,.7);for(let k=0;k<4;k++)eRing(p,0,-30,24+k*5+3*Math.sin(u*9+k),38+k*3,C[3+k],g*.9,2);
for(let i=0;i<18;i++){const s=(u*1.2+rand(i,1))%1;p.dot((rand(i,2)-.5)*54,-62+s*60,i%3?C[6]:WHITE,Math.sin(s*Math.PI)*g)}p.glow(0,-30,44,C[5],.35*g);
for(let i=0;i<5;i++){const y=-60+((u*50+i*14)%56);p.line(-24,y,24,y,C[6],.25*g)}`],
sharparrow:["Sharp Shooting","metal",.95,`const e=seg(u,0,.28);if(e<1){const x=-84+84*ease.inQuad(e);for(let i=0;i<30;i++)p.dot(x-i*1.6,-34+Math.sin(i*.5)*.0,C[3+(i%4)],(1-i/30));p.beam(x-46,-34,x,-34,2,C[5],.9);p.line(x-46,-34,x,-34,WHITE,1);p.tri(x,-39,x,-29,x+12,-34,WHITE,1);p.glow(x,-34,16,C[6],.7)}
impact(p,u,C,{t0:.28,r:34,c:6,y:-34});for(let i=0;i<8;i++){const s=seg(u,.28,.8),a=i*TAU/8;p.line(Math.cos(a)*8*s,-34+Math.sin(a)*8*s,Math.cos(a)*(10+36*s),-34+Math.sin(a)*(10+36*s),i%2?WHITE:C[6],1-s)}`],
falcon:["Blitz Beat","wood",1.1,`const e=seg(u,0,.5),x=-70+70*ease.outCubic(e),y=-130+98*ease.inQuad(e);for(let i=1;i<14;i++){const q=Math.max(0,e-i*.025);p.disc(-70+70*ease.outCubic(q)-1,-130+98*ease.inQuad(q),4-i*.25,C[2+(i%4)],.7-i*.04)}
if(e<1){const w=Math.sin(u*60)*5;p.poly([[x-16,y-6+w],[x-3,y],[x-14,y-14+w]],C[5],1);p.poly([[x+16,y-6+w],[x+3,y],[x+14,y-14+w]],C[5],1);p.poly([[x-5,y-3],[x+5,y-3],[x,y+11]],C[6],1);p.disc(x,y-4,3.4,C[7],1);p.dot(x+1,y-5,C[1],1);p.glow(x,y,18,C[6],.5)}
impact(p,u,C,{t0:.5,r:40,c:6,y:-30});for(let i=0;i<6;i++){const s=seg(u,.5,1),a=i*1.05;p.tri(Math.cos(a)*30*s,-30+Math.sin(a)*24*s-4,Math.cos(a)*30*s+3,-30+Math.sin(a)*24*s,Math.cos(a)*30*s-3,-30+Math.sin(a)*24*s+4,C[6],(1-s))}`],
volley:["Arrow Volley","wood",1.0,`for(let k=0;k<8;k++){const e=seg(u,k*.045,k*.045+.4);if(e<=0||e>=1)continue;const x=-42+k*12,y=-150+148*ease.inQuad(e);p.beam(x,y-28,x,y,1.4,C[4],.8);p.line(x,y-28,x,y,C[7],1);p.tri(x-3,y,x+3,y,x,y+8,WHITE,1);p.glow(x,y,7,C[6],.5)}
for(let k=0;k<8;k++){const e=seg(u,k*.045+.38,k*.045+.8);if(e<=0||e>=1)continue;const x=-42+k*12;p.line(x,-2,x,-14*(1-e)-2,C[5],1-e);spark(p,x,-3,6*(1-e),WHITE,1-e);for(let i=0;i<3;i++)p.dot(x+(i-1)*6*e,-3-8*e*rand(i,k),C[6],1-e)}ringOut(p,u,C,{r:56,c:5,d:.5,w:2});`],
coinstrike:["Mammonite","gold",1.0,`const e=seg(u,0,.45),A=1-seg(u,.55,1);p.glow(0,-30,24+34*e,C[5],.7*A);if(e<.5)star(p,0,-30,30*(1-e*2)+4,WHITE,1,u*5);
for(let i=0;i<10;i++){const an=i*TAU/10+.3,d=64*ease.outCubic(e)*(.5+rand(i,2)*.5),x=Math.cos(an)*d,y=-30+Math.sin(an)*d*.75+30*e*e*(1+rand(i,6)),w=Math.abs(Math.cos(u*18+i)),rr=6;eRing(p,x,y,rr*w+1,rr,C[5],A,2);p.disc(x,y,Math.max(0,rr*w-1),C[4],A);if(w>.5)p.dot(x-1,y-2,WHITE,A)}
ringOut(p,u,C,{y:-30,r:46,sq:1,c:6});`],
aurab:["Aura Blade","electric",1.5,`const g=env(u,.15,.78);p.glow(0,-24,46,C[3],.35*g);for(let i=0;i<9;i++){const x=-28+i*7,h=(24+rand(i,1)*26)*g,w=Math.sin(u*16+i*1.7);for(let j=0;j<h;j+=1){const q=j/h;p.dot(x+w*2*q,-j,q>.7?WHITE:q>.35?C[6]:C[4],(1-q*.5)*g)}p.glow(x,-h*.5,8,C[4],.25*g)}
orbit(p,u,C,{n:4,r:32,y:-22,c:6,s:2.5,sp:1.3});for(let i=0;i<10;i++){const s=(u*1.4+rand(i,1))%1;spark(p,(rand(i,2)-.5)*56,-10-s*60,3*Math.sin(s*Math.PI),i%2?WHITE:C[6],g)}ringOut(p,u,C,{r:40,c:5});`],
agiup:["Increase AGI","leaf",1.1,`const g=env(u,.1,.75);for(let k=0;k<6;k++){const s=(u*1.8+k/6)%1,x=-30+k*12,y=-s*104+10,L=16+rand(k,3)*16,a=Math.sin(s*Math.PI)*g;p.tri(x-3,y,x+3,y,x,y-L,C[5],a*.9);p.line(x,y,x,y-L*.7,WHITE,a)}
ringOut(p,u,C,{r:40,c:6});ringOut(p,u,C,{r:28,c:5,d:.15});motes(p,u,C,{n:18,spread:26,h:80,c:6});p.glow(0,-30,34,C[4],.3*g);`],
adrenaline:["Adrenaline","blood",1.1,`const b=1+.18*Math.sin(u*TAU*3.5),g=env(u,.1,.78);p.glow(0,-34,50*b,C[3],.55*g);p.glow(0,-34,28*b,C[5],.5*g);for(let k=0;k<2;k++)ringOut(p,u,C,{y:-34,r:54,sq:1,c:5,d:k*.2});
heart(p,0,-34,14*b,C[3],g);heart(p,0,-36,11*b,C[5],g);heart(p,-1,-38,5*b,WHITE,g*.9);for(let i=0;i<12;i++){const s=(u*1.4+rand(i,1))%1,a=rand(i,2)*TAU;p.dot(Math.cos(a)*(14+s*30),-34+Math.sin(a)*(14+s*30),i%3?C[6]:WHITE,Math.sin(s*Math.PI)*g)}`],
holyburst:["Holy Burst","holy",1.1,`rays(p,u,C,{n:16,y:-32,r1:78,c:6,spin:u*.6});ringOut(p,u,C,{y:-32,r:60,sq:1,c:6,w:3});ringOut(p,u,C,{y:-32,r:36,sq:1,c:7,d:.1});
const e=seg(u,0,.3);p.glow(0,-32,20+60*e,WHITE,.6*(1-seg(u,.15,.6)));for(let i=0;i<14;i++){const s=seg(u,.1,1),a=i*TAU/14+rand(i,1);spark(p,Math.cos(a)*(20+44*s*(.6+rand(i,2)*.6)),-32+Math.sin(a)*(20+44*s*(.6+rand(i,2)*.6)),4*(1-s),i%2?WHITE:C[6],1-s)}`],
bless:["Blessing","holy",1.3,`const g=env(u,.15,.78);rays(p,u,C,{n:12,y:-36,r1:50,c:6,spin:u,a:.8});p.glow(0,-34,44,C[5],.5*g);
for(let i=0;i<5;i++){const an=i*TAU/5+u*3;star(p,Math.cos(an)*34,-34+Math.sin(an)*34,5,C[7],g,u*5)}column(p,u,C,{w:10,h:96,c:6,a:.7});motes(p,u,C,{n:16,spread:30,h:90,c:6});ringOut(p,u,C,{r:44,c:6});`],
smite:["Smite","holy",1.1,`column(p,u,C,{w:14,h:160,c:6});const e=seg(u,.14,.5);if(e>0&&e<1){p.glow(0,-4,26+40*e,WHITE,.8*(1-e));star(p,0,-6,36*(1-e)+4,WHITE,1,0)}impact(p,u,C,{t0:.14,r:56});for(let i=0;i<6;i++){const s=seg(u,.2,.9),a=-Math.PI/2+(i-2.5)*.4;spark(p,Math.cos(a)*40*s,-6+Math.sin(a)*60*s,5*(1-s),WHITE,1-s)}`],

ember:["Ember Bolt","fire",1.1,`const e=seg(u,0,.2),A=1-seg(u,.55,1);p.glow(0,-30,24+50*ease.outCubic(e),C[4],.8*A);p.glow(0,-30,12+20*e,WHITE,.8*(1-seg(u,.1,.4)));if(u<.25)star(p,0,-30,26*(1-u/.25)+4,C[7],1,.3);
for(let i=0;i<9;i++){const x=(i-4)*7*ease.outCubic(seg(u,0,.3)),h=(22+rand(i,1)*34)*Math.sin(Math.min(1,seg(u,.05,.8))*Math.PI),w=Math.sin(u*24+i*2);for(let j=0;j<h;j++){const q=j/h;p.dot(x+w*3*q*q,-j-2,q>.75?C[7]:q>.45?C[6]:q>.2?C[5]:C[3],A*(1-q*.3));p.dot(x+1+w*3*q*q,-j-2,q>.5?C[6]:C[4],A*.7)}}
for(let i=0;i<16;i++){const s=seg(u,.05,1),a=-Math.PI*(.1+.8*rand(i,1)),sp=30+60*rand(i,2);p.dot(Math.cos(a)*sp*s,-6+Math.sin(a)*sp*s+50*s*s,i%3?C[6]:WHITE,1-s)}ringOut(p,u,C,{r:48,c:5,d:.02});`],
frost:["Frost Shard","ice",1.2,`const e=seg(u,0,.25),A=env(u,.05,.7);p.glow(0,-30,30+30*e,C[5],.6*(1-seg(u,.2,.9)));if(u<.2)star(p,0,-30,22*(1-u/.2)+3,WHITE,1,.8);
const cr=[[-18,0,34,7,-.25],[17,0,30,6,.3],[0,2,44,9,0],[-30,2,20,5,-.5],[30,2,22,5,.5],[-8,-1,26,5,-.1],[9,-1,24,5,.15]];cr.forEach(([x,y,h,w,l],i)=>{const q=ease.outBack?ease.outBack(seg(u,.06+i*.025,.3+i*.025)):seg(u,.06,.3),hh=h*q*(1-seg(u,.78,1));if(hh<1)return;p.poly([[x-w/2,y],[x+w/2,y],[x+l*hh+w*.15,y-hh],[x+l*hh-w*.15,y-hh]],C[4],A);p.poly([[x-w/6,y],[x+w/2,y],[x+l*hh+w*.15,y-hh]],C[6],A*.9);p.line(x-w/4,y,x+l*hh*.8,y-hh*.9,WHITE,A*.8)});
ringOut(p,u,C,{r:46,c:6,d:.04});for(let i=0;i<14;i++){const s=(u*1.2+rand(i,1))%1;p.dot((rand(i,2)-.5)*70,-70+s*70,i%2?WHITE:C[6],Math.sin(s*Math.PI)*A)}`],
gale:["Gale Spark","cyber",1.0,`const A=1-seg(u,.55,1),f=Math.floor(u*22);for(let b=0;b<5;b++){const a0=b*TAU/5+rand(b,f)*.6;let x=0,y=-30;for(let s=0;s<6;s++){const nx=x+Math.cos(a0+(rand(s,b,f)-.5)*1.2)*11,ny=y+Math.sin(a0+(rand(s,b,f)-.5)*1.2)*11*.9;const k=seg(u,b*.03,b*.03+.25);if(k>0&&s/6<k){p.line(x,y,nx,ny,C[6],A);p.line(x+1,y,nx+1,ny,WHITE,A*.8)}x=nx;y=ny}}
p.glow(0,-30,26+20*Math.sin(u*30)**2,C[5],.7*A);if(u<.3)star(p,0,-30,20*(1-u/.3)+4,WHITE,1,u*3);
for(let k=0;k<2;k++){for(let i=0;i<30;i++){const a=u*9+i*.21+k*3.1,r=8+i*1.7;p.dot(Math.cos(a)*r,-30+Math.sin(a)*r*.45,i%4?C[5]:WHITE,A*(1-i/34)*.8)}}ringOut(p,u,C,{y:-30,r:48,sq:.4,c:6,d:.05});`],
pulse:["Pulse Burst","arcane",1.1,`const c=seg(u,0,.3),b=seg(u,.28,.7),A=1-seg(u,.55,1);if(u<.32){p.glow(0,-34,12+14*c,C[5],.8);p.disc(0,-34,2+8*c,C[6],1);p.disc(0,-34,1+4*c,WHITE,1);for(let i=0;i<10;i++){const a=i*TAU/10+u*8,d=50*(1-c)+6;p.dot(Math.cos(a)*d,-34+Math.sin(a)*d,C[6],1)}}
else{p.glow(0,-30,20+56*ease.outCubic(b),C[5],.7*A);p.glow(0,-30,14+24*b,WHITE,.7*A);p.disc(0,-30,30*ease.outCubic(b),C[4],.45*A);eRing(p,0,-30,34*ease.outCubic(b),34*ease.outCubic(b),WHITE,A,2)}
ringOut(p,u,C,{r:76,c:6,d:.3,w:3});ringOut(p,u,C,{r:52,c:5,d:.38});for(let i=0;i<16;i++){const a=i*TAU/16,s=seg(u,.3,1);p.line(Math.cos(a)*30*s,-30+Math.sin(a)*30*s*.8,Math.cos(a)*(34+30*s),-30+Math.sin(a)*(34+30*s)*.8,i%2?WHITE:C[6],A)}`],
crush:["Crushing Blow","stone",1.0,`slashArc(p,u,C,{r:44,y:-32,a0:-2.7,a1:.5,w:11,c:6});const t=seg(u,.3,.9);if(t>0){p.glow(0,-30,30*(1-t)+10,C[6],.8*(1-t));if(t<.35)star(p,0,-30,30*(1-t/.35)+4,WHITE,1,.4);for(let i=0;i<8;i++){const a=-Math.PI*(.1+.8*rand(i,1)),s=40*rand(i,2)+14;p.rect(Math.cos(a)*s*t*1.4,-24+Math.sin(a)*s*t+80*t*t,3,3,i%2?C[5]:C[7],1-t)}}
const st=env(seg(u,.35,1),.1,.8);for(let i=0;i<3;i++){const a=u*9+i*TAU/3;star(p,Math.cos(a)*16,-70+Math.sin(a)*5,5,C[7],st,u*8)}ringOut(p,u,C,{y:-6,r:50,c:5,d:.3});`],
taunt:["Provoke","blood",1.2,`const g=env(u,.1,.7),pp=1+.2*Math.sin(u*38);for(let k=0;k<3;k++)ringOut(p,u,C,{y:-30,r:50,sq:1,c:5,d:k*.12,w:2});
p.glow(0,-76,18,C[4],.5*g);p.poly([[-5,-92],[5,-92],[3,-76],[-3,-76]],C[6],g);p.disc(0,-70,3.2*pp,C[6],g);p.disc(0,-70,1.5,WHITE,g);
const sh=seg(u,.35,.9);const col=C[5];const sx=0,sy=-30;const A=g*(1-sh*.6);p.poly([[sx-14,sy-16],[sx+14,sy-16],[sx+14,sy+4],[sx,sy+18],[sx-14,sy+4]],C[3],A*.8);p.poly([[sx-10,sy-12],[sx+10,sy-12],[sx+10,sy+2],[sx,sy+13],[sx-10,sy+2]],C[5],A*.8);
if(sh>0){p.line(0,sy-16,-3,sy-4,C[0],1);p.line(-3,sy-4,3,sy+4,C[0],1);p.line(3,sy+4,0,sy+17,C[0],1);for(let i=0;i<8;i++){const a=i*TAU/8;p.dot(Math.cos(a)*(10+30*sh),sy+Math.sin(a)*(10+30*sh),C[6],1-sh)}}
for(let i=0;i<8;i++){const a=i*TAU/8+.3,d=70*(1-ease.outCubic(seg(u,0,.5)))+12;p.line(Math.cos(a)*d,-30+Math.sin(a)*d,Math.cos(a)*(d+10),-30+Math.sin(a)*(d+10),C[6],g*.8)}`],
hammerfall:["Hammer Fall","metal",1.1,`const e=seg(u,0,.3);if(e<1){const y=-150+142*e*e;p.rect(-16,y-14,32,20,C[5],1);p.rect(-16,y-14,32,5,WHITE,.9);p.rect(-16,y+2,32,4,C[3],1);p.rect(-3,y+6,6,40,C[2],1);p.glow(0,y,20,C[6],.5)}
impact(p,u,C,{t0:.3,r:72,c:6});const t=seg(u,.3,.9);for(let i=0;i<7;i++){const a=i*TAU/7+.2,d=70*ease.outCubic(t);p.line(0,0,Math.cos(a)*d,Math.sin(a)*d*.3,C[1],(1-t)*.9);p.line(0,1,Math.cos(a)*d*.9,Math.sin(a)*d*.27+1,C[6],(1-t)*.6)}
const st=env(seg(u,.35,1),.1,.8);for(let i=0;i<3;i++){const a=u*9+i*TAU/3;star(p,Math.cos(a)*18,-66+Math.sin(a)*5,5,C[7],st,u*8)}`],
envenom:["Envenom","poison",1.2,`const g=env(u,.1,.75);const b=seg(u,.05,.4);const bx=ease.outCubic(b);p.glow(0,-30,40,C[4],.35*g);for(let i=0;i<5;i++){const x=(i-2)*10,s=(u*1.6+rand(i,1))%1,y=-60+s*50;p.disc(x,y,2.2,C[6],Math.sin(s*Math.PI)*g);p.line(x,y-6,x,y,C[5],Math.sin(s*Math.PI)*g*.7)}
for(let i=0;i<8;i++){const a=i*TAU/8+u*2,r=22+6*Math.sin(u*7+i),x=Math.cos(a)*r,y=-26+Math.sin(a)*r*.6,rr=4+3*rand(i,1);eRing(p,x,y,rr,rr,C[6],g*.9,1);p.disc(x,y,rr*.6,C[4],g*.4);p.dot(x-rr*.4,y-rr*.4,WHITE,g)}
p.glow(0,-4,38,C[3],.5*g);eRing(p,0,-2,30*bx,9*bx,C[5],g,2);for(let i=0;i<10;i++){const s=(u*1.2+rand(i,5))%1;p.dot((rand(i,6)-.5)*44,-4-s*40,i%3?C[6]:C[7],Math.sin(s*Math.PI)*g)}
p.poly([[-9,-48],[9,-48],[8,-40],[3,-36],[3,-31],[-3,-31],[-3,-36],[-8,-40]],C[7],g*.9);p.disc(-4,-43,2,C[0],g);p.disc(4,-43,2,C[0],g);`],
coinstrike:["Coin Strike","gold",1.0,`const e=seg(u,0,.4),A=1-seg(u,.55,1);for(let i=0;i<7;i++){const k=seg(u,i*.04,i*.04+.3),a=-2.4+i*.55,sx=Math.cos(a)*70*(1-ease.outCubic(k)),sy=-30+Math.sin(a)*70*(1-ease.outCubic(k)),w=Math.abs(Math.cos(u*22+i));if(k<1){eRing(p,sx,sy,6*w+1,6,C[5],1,2);p.disc(sx,sy,Math.max(0,6*w-1),C[4],1);p.dot(sx-1,sy-2,WHITE,1)}}
const f=seg(u,.28,.8);p.glow(0,-30,20+40*f,C[5],.8*(1-f));if(f>0&&f<.4)star(p,0,-30,28*(1-f/.4)+4,WHITE,1,.5);for(let i=0;i<7;i++){const h=(14+rand(i,1)*20)*Math.sin(f*Math.PI)*(f>0?1:0),x=(i-3)*6;for(let j=0;j<h;j++)p.dot(x+Math.sin(u*20+i)*2*(j/h),-12-j,j>h*.7?C[7]:C[5],1-f*.5)}
for(let i=0;i<9;i++){const a=i*TAU/9+.4,s=seg(u,.3,1),d=50*ease.outCubic(s);if(s>0)eRing(p,Math.cos(a)*d,-30+Math.sin(a)*d*.7+30*s*s,3,3,C[5],1-s,1)}ringOut(p,u,C,{y:-6,r:44,c:6,d:.3});`],
aurab:["Aura Blade","electric",1.6,`const g=env(u,.15,.8),b=ease.outCubic(seg(u,0,.25));p.glow(0,-34,50,C[3],.4*g);
p.poly([[-4,-86*b-4],[4,-86*b-4],[4,-26],[-4,-26]],C[5],g);p.poly([[0,-86*b-4],[4,-86*b-4],[4,-26],[0,-26]],C[7],g);p.tri(-4,-86*b-4,4,-86*b-4,0,-98*b-4,WHITE,g);p.rect(-12,-26,24,4,C[4],g);p.rect(-3,-22,6,12,C[3],g);
for(let i=0;i<18;i++){const x=(rand(i,1)-.5)*14,s=(u*1.8+rand(i,2))%1,y=-26-s*70*b;p.dot(x*(1-s*.4)+Math.sin(u*14+i)*2,y,i%3?C[6]:WHITE,Math.sin(s*Math.PI)*g)}
for(let k=0;k<3;k++){for(let j=0;j<70*b;j+=2){const w=Math.sin(j*.25-u*22+k*2)*(3+k);p.dot(w*(k%2?1:-1),-26-j,C[5-k%2],g*.5*(1-j/90))}}orbit(p,u,C,{n:3,r:26,y:-34,c:6,s:2,sp:1.5});ringOut(p,u,C,{r:36,c:5});`],
focus:["Concentration","holy",1.2,`const g=env(u,.15,.75),e=1-ease.outCubic(seg(u,0,.6));const R=64*e+14;eRing(p,0,-34,R,R,C[6],g,2);eRing(p,0,-34,R*.55,R*.55,C[5],g,1);
for(let i=0;i<4;i++){const a=i*Math.PI/2;p.line(Math.cos(a)*(R+10),-34+Math.sin(a)*(R+10),Math.cos(a)*(R*.3),-34+Math.sin(a)*(R*.3),C[7],g);p.line(Math.cos(a)*(R+2),-34+Math.sin(a)*(R+2),Math.cos(a)*(R+10),-34+Math.sin(a)*(R+10),WHITE,g)}
p.glow(0,-34,22,C[5],.55*g);p.disc(0,-34,2.6,WHITE,g);const eye=seg(u,.5,.8);if(eye>0)star(p,0,-34,16*Math.sin(eye*Math.PI)+3,WHITE,g,0);ringOut(p,u,C,{y:-34,r:44,sq:1,c:6,d:.55});`],
cloakb:["Shadow Cloak","shadow",1.3,`const g=env(u,.3,.7);for(let k=0;k<4;k++)eRing(p,0,-30,24+k*5+3*Math.sin(u*9+k),38+k*3,C[3+k],g*.9,2);
for(let i=0;i<18;i++){const s=(u*1.2+rand(i,1))%1;p.dot((rand(i,2)-.5)*54,-62+s*60,i%3?C[6]:WHITE,Math.sin(s*Math.PI)*g)}p.glow(0,-30,44,C[5],.35*g);
for(let i=0;i<7;i++){const y=-56+i*8,s=(u*3+rand(i,2))%1,x=44-s*88;p.line(x,y,x+22,y,C[6],Math.sin(s*Math.PI)*g);p.line(x+4,y,x+22,y,WHITE,Math.sin(s*Math.PI)*g*.6)}`],
agiup:["Swift Wind","leaf",1.2,`const g=env(u,.1,.78);for(let k=0;k<3;k++){for(let j=0;j<44;j++){const q=j/44,a=u*7+q*7+k*2.1,r=10+q*24,y=-4-q*78+ (k-1)*0;p.dot(Math.cos(a)*r,y+Math.sin(a)*r*.3,q>.8?WHITE:C[5+(k%2)],g*(1-q)*1.1);p.dot(Math.cos(a)*r+1,y+Math.sin(a)*r*.3,C[4],g*(1-q)*.6)}}
for(let i=0;i<8;i++){const y=-70+i*9,s=(u*3+rand(i,3))%1,x=-50+s*100;p.line(x,y,x-20,y,C[6],Math.sin(s*Math.PI)*g);p.dot(x,y,WHITE,Math.sin(s*Math.PI)*g)}
for(let i=0;i<6;i++){const s=(u*1.5+i/6)%1,a=i*1.9;p.tri(Math.cos(a)*30,-10-s*70,Math.cos(a)*30+5,-6-s*70,Math.cos(a)*30+2,-14-s*70,C[6],Math.sin(s*Math.PI)*g)}ringOut(p,u,C,{r:40,c:6});p.glow(0,-30,34,C[4],.28*g);`],

sweep:["Sweeping Strike","metal",.9,`const e=seg(u,.04,.5),A=1-seg(u,.5,1);const R=66,sq=.42,y0=-24;
for(let k=0;k<3;k++){const rr=R-k*7;const head=-1.6+TAU*1.05*e;for(let i=0;i<46;i++){const q=i/46,an=head-q*3.6;if(head-q*3.6<-1.6)continue;const th=(1-q)*(5-k*1.2)+.6;for(let t=-th;t<=th;t+=.7){const x=Math.cos(an)*(rr+t),y=y0+Math.sin(an)*(rr+t)*sq;const front=Math.sin(an)>0;p.dot(x,y-(k*2),q<.18?WHITE:q<.5?C[7-k]:C[5-k],A*(1-q*.85))}}}
const an=-1.6+TAU*1.05*e;if(e>0&&e<1){spark(p,Math.cos(an)*R,y0+Math.sin(an)*R*sq,8,WHITE,1);p.glow(Math.cos(an)*R,y0+Math.sin(an)*R*sq,14,C[6],.6)}
for(let i=0;i<14;i++){const a=rand(i,1)*TAU,d=R*(.5+.6*rand(i,2))*ease.outCubic(e);p.dot(Math.cos(a)*d,y0+Math.sin(a)*d*sq,i%2?C[6]:WHITE,A)}ringOut(p,u,C,{y:-4,r:R+6,sq,c:5,d:.3,w:2});`],
crush:["Crushing Blow","stone",.8,`slashArc(p,u,C,{r:44,y:-32,a0:-2.7,a1:.5,w:11,c:6});const t=seg(u,.3,.9);if(t>0){p.glow(0,-30,30*(1-t)+10,C[6],.8*(1-t));if(t<.35)star(p,0,-30,30*(1-t/.35)+4,WHITE,1,.4);for(let i=0;i<8;i++){const a=-Math.PI*(.1+.8*rand(i,1)),s=40*rand(i,2)+14;p.rect(Math.cos(a)*s*t*1.4,-24+Math.sin(a)*s*t+80*t*t,3,3,i%2?C[5]:C[7],1-t)}}ringOut(p,u,C,{y:-6,r:50,c:5,d:.3});`],
hammerfall:["Hammer Fall","metal",1.0,`const e=seg(u,0,.3);if(e<1){const y=-150+142*e*e;p.rect(-16,y-14,32,20,C[5],1);p.rect(-16,y-14,32,5,WHITE,.9);p.rect(-16,y+2,32,4,C[3],1);p.rect(-3,y+6,6,40,C[2],1);p.glow(0,y,20,C[6],.5)}
impact(p,u,C,{t0:.3,r:72,c:6});const t=seg(u,.3,.9);for(let i=0;i<8;i++){const a=i*TAU/8+.2,d=70*ease.outCubic(t);p.line(0,0,Math.cos(a)*d,Math.sin(a)*d*.3,C[1],(1-t)*.9);p.line(0,1,Math.cos(a)*d*.9,Math.sin(a)*d*.27+1,C[6],(1-t)*.6)}`],
frost:["Frost Shard","ice",.9,`const A=env(u,.05,.6);p.glow(0,-30,26+26*seg(u,0,.25),C[5],.6*(1-seg(u,.2,.9)));if(u<.2)star(p,0,-30,20*(1-u/.2)+3,WHITE,1,.8);
for(let i=0;i<9;i++){const a=-Math.PI*(.05+.9*rand(i,1)),s=seg(u,.02,.8),L=(14+20*rand(i,2))*ease.outCubic(s),x=Math.cos(a)*26*ease.outCubic(s),y=-26+Math.sin(a)*26*ease.outCubic(s)*.8+22*s*s;shard(p,x,y,a,L*.5,3,i%2?C[6]:C[5],1-s*.8);}
ringOut(p,u,C,{y:-26,r:36,sq:.9,c:6,d:.03});for(let i=0;i<10;i++){const s=(u*1.2+rand(i,1))%1;p.dot((rand(i,2)-.5)*50,-50+s*50,i%2?WHITE:C[6],Math.sin(s*Math.PI)*A)}`],
quick:["Fury Quicken","volt",1.1,`const g=env(u,.1,.78);for(let k=0;k<3;k++){const s=(u*1.6+k/3)%1,y=-8-s*84,a=Math.sin(s*Math.PI)*g;for(const d of [-1,1]){p.line(d*12,y,0,y-9,C[6],a);p.line(d*12,y+1,0,y-8,WHITE,a*.8)}p.line(-12,y-9,0,y-18,C[5],a);p.line(12,y-9,0,y-18,C[5],a)}
for(let i=0;i<3;i++){const x=-18+i*18,ph=Math.sin(u*TAU*4+i*2);const a=g*(.25+.35*(i==1?1:0));slashArc(p,(u*3.2)%1,C,{r:30,y:-30,a0:-2.2,a1:-.4,w:5,c:6})}
ringOut(p,u,C,{r:40,c:6});p.glow(0,-30,34,C[4],.3*g);for(let i=0;i<10;i++){const s=(u*2+rand(i,1))%1;p.line(-50+rand(i,2)*100,-s*80,-50+rand(i,2)*100,-s*80-12,C[6],Math.sin(s*Math.PI)*g*.7)}`],
adrenaline:["Adrenaline Rush","blood",1.2,`const g=env(u,.1,.78),b=1+.12*Math.sin(u*TAU*4);p.glow(0,-30,52*b,C[3],.5*g);for(let k=0;k<3;k++)ringOut(p,u,C,{y:-30,r:48,sq:1,c:5,d:k*.16});
for(let k=0;k<4;k++){const s=(u*2+k/4)%1,y=-4-s*86,a=Math.sin(s*Math.PI)*g;for(const d of [-1,1]){p.line(d*14,y,0,y-10,C[6],a);p.line(d*14,y+1,0,y-9,WHITE,a*.8)}}
for(let i=0;i<16;i++){const a=rand(i,1)*TAU,s=(u*1.8+rand(i,2))%1,d=10+s*34;p.line(Math.cos(a)*d,-30+Math.sin(a)*d,Math.cos(a)*(d+7),-30+Math.sin(a)*(d+7),i%2?C[6]:C[7],Math.sin(s*Math.PI)*g)}
slashArc(p,(u*2.6)%1,C,{r:26,y:-30,a0:-2.6,a1:-.2,w:6,c:6});slashArc(p,(u*2.6+.5)%1,C,{r:26,y:-30,a0:-.2,a1:-2.6,w:6,c:5,flip:-1});`],
meteor1:["Single meteor","fire",.9,`const e=seg(u,0,.4);if(e<1){const x=-46*(1-e),y=-150*(1-e)-6,s=7;for(let i=1;i<16;i++)p.disc(x-i*1.1*1.3,y-i*3.8,s*(1-i/18),C[2+(i%4)],.75-i*.04);p.disc(x,y,s,C[6],1);p.disc(x+1,y,s*.55,WHITE,1);p.glow(x,y,s*3,C[5],.6)}
impact(p,u,C,{t0:.4,r:48,c:6,y:-2});const t=seg(u,.4,1);for(let i=0;i<6;i++){const h=(14+rand(i,1)*18)*Math.sin(t*Math.PI),x=(i-2.5)*7;for(let j=0;j<h;j++)p.dot(x+Math.sin(u*20+i)*2,-j-1,j>h*.7?C[7]:C[5],1)}`],
thunder1:["Single lightning strike","electric",.7,`bolt(p,u,C,{x:0,t0:.05,t1:.28,seed:2,c:6});if(u>.05&&u<.3){p.glow(0,-60,50,C[4],.4*(1-seg(u,.1,.3)))}impact(p,u,C,{t0:.08,r:42,c:6,y:-2});for(let i=0;i<5;i++){const s=seg(u,.1,.7),a=-Math.PI*(.15+.7*rand(i,1));spark(p,Math.cos(a)*26*s,-4+Math.sin(a)*34*s,4*(1-s),WHITE,1-s)}`],
};
for(const [id,[name,pal,dur,body]] of Object.entries(S)){
 const src=`import { spark, star, eRing, mk, rays, ringOut, motes, column, orbit, slashArc, fall, impact, rune, bolt, heart, crossG, shard } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const seg=(t,a,b)=>clamp((t-a)/(b-a)), env=(t,a=0.12,b=0.7)=>Math.min(seg(t,0,a),1-seg(t,b,1));
const e = mk(${JSON.stringify(name)}, ${JSON.stringify(name+" - original skill effect for Runeforge Online")}, ${JSON.stringify(pal)}, ${dur}, (p,u,C)=>{${body}});
export const meta = e.meta; export const draw = e.draw;
`;
 writeFileSync(D+id+".js",src);
}
console.log(Object.keys(S).length);

const PJ={
pj_ember:["Ember projectile","fire",.5,`p.glow(8,0,14,C[4],.7);for(let i=1;i<14;i++){const w=Math.sin(u*TAU*3+i)*1.5;p.disc(8-i*1.7,w,5.5-i*.38,C[2+(i%4)],.8-i*.05)}p.disc(8,0,5.5,C[6],1);p.disc(9,0,3,C[7],1);p.disc(9,0,1.4,WHITE,1);`],
pj_frost:["Frost projectile","ice",.5,`p.glow(6,0,13,C[5],.6);for(let i=1;i<12;i++)p.dot(6-i*1.8+(rand(i,Math.floor(u*8))-.5)*3,(rand(i,2)-.5)*5,i%2?WHITE:C[6],1-i/13);p.poly([[-8,0],[4,-4],[16,0],[4,4]],C[4],1);p.poly([[-8,0],[4,-4],[16,0]],C[6],1);p.line(-6,0,15,0,WHITE,1);`],
pj_gale:["Gale projectile","cyber",.4,`const f=Math.floor(u*16);let x=-26,y=0;p.glow(0,0,18,C[5],.5);for(let s=0;s<8;s++){const nx=x+7,ny=(rand(s,f)-.5)*12*(s>0&&s<7?1:0);p.line(x,y,nx,ny,C[6],1);p.line(x,y+1,nx,ny+1,WHITE,.8);x=nx;y=ny}p.glow(x,y,8,WHITE,.8);spark(p,x,y,5,WHITE,1);`],
pj_arrow:["Arrow projectile","wood",.4,`p.line(-22,0,12,0,C[5],1);p.line(-22,-1,12,-1,C[6],.7);p.tri(12,-4,12,4,22,0,WHITE,1);p.tri(-22,0,-27,-5,-18,0,C[6],1);p.tri(-22,0,-27,5,-18,0,C[6],1);p.glow(18,0,8,C[7],.5);for(let i=0;i<5;i++)p.dot(-28-i*3,(rand(i,3)-.5)*3,C[6],.6-i*.1);`],
pj_falcon:["Falcon projectile","wood",.45,`const w=Math.sin(u*TAU*2)*9;p.poly([[2,0],[-4,-8-w],[-16,-12-w],[-8,-1]],C[5],1);p.poly([[2,0],[-4,8+w],[-16,12+w],[-8,1]],C[4],1);p.poly([[-12,-3],[8,-3],[18,0],[8,3],[-12,3]],C[6],1);p.tri(-12,-3,-24,-5,-24,5,C[4],1);p.tri(18,0,12,-2,12,2,C[7],1);p.disc(10,-1,1.5,C[0],1);p.glow(0,0,18,C[5],.3);`],
pj_orb:["Orb projectile","arcane",.5,`p.glow(0,0,18,C[5],.6);p.disc(0,0,7,C[5],1);p.disc(0,0,4.6,C[6],1);p.disc(-1,-1,2.2,WHITE,1);for(let i=0;i<3;i++){const a=u*TAU+i*2.1;p.disc(Math.cos(a)*11,Math.sin(a)*8,1.8,C[7],1)}for(let i=1;i<9;i++)p.dot(-i*2.6,(rand(i,Math.floor(u*9))-.5)*6,C[6],.8-i*.08);`],
};
for(const [id,[name,pal,dur,body]] of Object.entries(PJ)){
 const src=`import { mk, spark, star, eRing } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk(${JSON.stringify(name)}, ${JSON.stringify(name)}, ${JSON.stringify(pal)}, ${dur}, (p,u,C)=>{${body}});
export const meta = { ...e.meta, size:[64,32], origin:[32,16], loop:true, bg:"dark" }; export const draw = e.draw;
`;
 writeFileSync(D+id+".js",src);}
const LOOP={
sanct_z:["Sanctuary zone","holy",1.2,[160,144],[80,112],`eRing(p,0,-4,62,62*.34,C[6],1,2);eRing(p,0,-4,50,50*.34,C[5],.8,1);for(let i=0;i<6;i++){const a=i*TAU/6,a2=a+TAU/6*2;p.line(Math.cos(a)*50,-4+Math.sin(a)*50*.34,Math.cos(a2)*50,-4+Math.sin(a2)*50*.34,C[5],.7)}p.glow(0,-4,56,C[3],.3);
for(let i=0;i<16;i++){const s=(u+rand(i,1))%1,a=rand(i,2)*TAU,r=rand(i,3)*52,x=Math.cos(a)*r,y0=-4+Math.sin(a)*r*.34,h=s*46;p.line(x,y0,x,y0-h,C[6],Math.sin(s*Math.PI)*.8);p.dot(x,y0-h,WHITE,Math.sin(s*Math.PI))}crossG(p,0,-30+Math.sin(u*TAU)*2,0,C[6],0);`],
kyrie_l:["Barrier aura","holy",1.6,[160,144],[80,112],`const R=40,a=.55+.2*Math.sin(u*TAU);p.glow(0,-34,R*1.2,C[3],.2);eRing(p,0,-34,R,R*1.08,C[6],a,1);eRing(p,0,-34,R-2,R*1.08-2,C[4],a*.6,1);for(let i=0;i<8;i++){const an=u*TAU+i*TAU/8,ph=Math.sin(an);p.dot(Math.cos(an)*R,-34+Math.sin(an)*R*1.08,WHITE,.8)}const sw=(u*2)%1;for(let i=0;i<20;i++){const an=-1.2+i*.06+sw*6;p.dot(Math.cos(an)*R*.96,-34+Math.sin(an)*R*1.03,C[7],.5*(1-i/20))}`],
st_stun:["Stun stars","holy",.8,[64,64],[32,48],`for(let i=0;i<3;i++){const a=u*TAU+i*TAU/3;star(p,Math.cos(a)*14,Math.sin(a)*4-14,5,C[6],.95,u*TAU*2)}`],
st_freeze:["Frozen block","ice",1.0,[64,64],[32,52],`const sh=.55+.15*Math.sin(u*TAU);p.poly([[-16,-4],[-12,-30],[0,-40],[12,-30],[16,-4],[8,0],[-8,0]],C[4],.5);p.poly([[-12,-26],[0,-36],[8,-30],[-4,-6]],C[6],.4);eRing(p,0,-4,16,5,C[6],.8,1);p.line(-8,-30,-2,-10,WHITE,.8);spark(p,-6+((u*2)%1)*14,-26+((u*2)%1)*10,4,WHITE,Math.sin(((u*2)%1)*Math.PI));for(let i=0;i<4;i++)p.dot(-14+i*9,-36+(u+i*.25)%1*8,WHITE,.7)`],
st_poison:["Poison bubbles","poison",1.0,[64,64],[32,48],`for(let i=0;i<5;i++){const s=(u+i/5)%1,x=Math.sin(i*2.4+s*4)*10,y=-s*34,r=2+s*2.2;eRing(p,x,y,r,r,C[6],Math.sin(s*Math.PI),1);p.dot(x-r*.4,y-r*.4,WHITE,Math.sin(s*Math.PI)*.9)}p.glow(0,-10,16,C[3],.3);`],
st_slow:["Slow chill","ice",1.0,[64,64],[32,48],`for(let i=0;i<5;i++){const s=(u+i/5)%1,x=Math.sin(i*3.1)*14,y=-s*34+4;spark(p,x,y,3,i%2?WHITE:C[6],Math.sin(s*Math.PI))}eRing(p,0,2,16,5,C[5],.6,1);p.glow(0,-6,16,C[3],.2);`],
};

for(const [id,[name,pal,dur,size,origin,body]] of Object.entries(LOOP)){
 const src=`import { mk, spark, star, eRing, crossG } from "./_kit.js";
import { ease, clamp, TAU, WHITE, rand } from "../../core/index.js";
const e = mk(${JSON.stringify(name)}, ${JSON.stringify(name)}, ${JSON.stringify(pal)}, ${dur}, (p,u,C)=>{${body}});
export const meta = { ...e.meta, size:${JSON.stringify(size)}, origin:${JSON.stringify(origin)}, loop:true, bg:"dark" }; export const draw = e.draw;
`;
 writeFileSync(D+id+".js",src);}
