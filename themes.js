/* Surfwear (estampa de camiseta dos anos 90/2000) e Tribal. Cor chapada, desenhado por código. */
const TAU=Math.PI*2;
/* lâmina curva de tatuagem tribal, com farpas */
function tribe(c,x,y,s,rot,col,flip=1){
 c.save();c.translate(x,y);c.rotate(rot);c.scale(s/100,s/100*flip);c.fillStyle=col;
 c.fill(new Path2D('M0 8C40 -30 95 -45 150 -20C185 -4 205 -30 196 -62C232 -22 214 28 168 22C128 16 108 -12 70 0C100 0 122 14 128 38C104 16 72 16 52 32C62 46 82 52 104 46C74 76 34 62 26 36C16 40 6 30 0 8Z'));
 c.fill(new Path2D('M60 -28C68 -62 100 -80 140 -76C112 -66 100 -52 102 -36C88 -42 74 -38 60 -28Z'));
 c.restore();
}
export const SURF=[['#10384f','#f2e3c2','#f0603f','#f6b32b'],['#f2e3c2','#10384f','#e8472f','#0f8b8d'],['#0f8b8d','#fff4da','#10384f','#ffb629'],['#e8593c','#fff0d2','#10384f','#ffc93c'],['#1d1d1f','#f2e3c2','#19b5b0','#ff6b4a']];
const circle=(c,x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()};
function palm(c,x,y,s,col,sway){
 c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=c.fillStyle=col;c.lineCap='round';
 c.lineWidth=7;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(18,-50,4,-105);c.stroke();
 c.translate(4,-105);c.rotate(sway);
 for(const a of [-3,-2.35,-1.6,-.8,-.1,.55]){c.save();c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(35,-22,72,8);c.quadraticCurveTo(36,0,0,7);c.fill();c.restore()}
 c.restore();
}
function hibiscus(c,x,y,r,col,center,rot){
 c.save();c.translate(x,y);c.rotate(rot);
 for(let i=0;i<5;i++){c.rotate(TAU/5);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-r,-r*.3,-r*.7,-r*1.2,0,-r*.9);c.bezierCurveTo(r*.7,-r*1.2,r,-r*.3,0,0);c.fillStyle=col;c.fill()}
 c.strokeStyle=center;c.lineWidth=r*.09;c.beginPath();c.moveTo(0,0);c.lineTo(r*.55,-r*.6);c.stroke();circle(c,r*.55,-r*.6,r*.13,center);c.restore();
}
/* prancha com pintura própria */
function board(c,x,y,len,rot,kind,[bg,ink,hot,sun]){
 c.save();c.translate(x,y);c.rotate(rot);const w=len*.13,h=len/2;
 const q=new Path2D(`M0 ${-h}C${w*.9} ${-h*.72} ${w*1.15} ${-h*.1} ${w*.85} ${h*.55}Q${w*.6} ${h*.95} 0 ${h}Q${-w*.6} ${h*.95} ${-w*.85} ${h*.55}C${-w*1.15} ${-h*.1} ${-w*.9} ${-h*.72} 0 ${-h}Z`);
 c.shadowColor='#0008';c.shadowBlur=len*.04;c.shadowOffsetX=len*.03;c.fillStyle=[sun,'#fff6e0',hot,ink,'#19b5b0'][kind%5];c.fill(q);c.shadowColor='transparent';
 c.save();c.clip(q);
 if(kind%5===0){[hot,ink,hot].forEach((col,i)=>{c.fillStyle=col;c.fillRect(-w*2,-h*.15+i*h*.13,w*4,h*(i===1?.1:.05))})}
 else if(kind%5===1){for(const [fx,fy,r] of [[0,-.45,1],[-.7,.2,.8],[.6,.55,.9]])hibiscus(c,w*fx,h*fy,w*r,hot,sun,fy*5)}
 else if(kind%5===2){c.fillStyle=sun;for(const d of [-1,0,1]){c.beginPath();c.moveTo(d*w*.6-w*.45,h);c.bezierCurveTo(d*w-w,h*.3,d*w+w*.5,h*.2,d*w*.5,-h*.3);c.bezierCurveTo(d*w+w,h*.25,d*w,h*.6,d*w*.6+w*.45,h);c.fill()}}
 else if(kind%5===3){tribe(c,0,h*.25,w*1.5,-1.57,sun);tribe(c,0,-h*.25,w*1.5,1.57,sun)}
 else{for(let i=0;i<9;i++){c.fillStyle=i%2?'#fff6e0':ink;c.beginPath();c.moveTo(-w*2,-h+i*h*.24);c.lineTo(w*2,-h*1.35+i*h*.24);c.lineTo(w*2,-h*1.23+i*h*.24);c.lineTo(-w*2,-h*.88+i*h*.24);c.fill()}}
 c.restore();
 c.strokeStyle='#0005';c.lineWidth=len*.004;c.beginPath();c.moveTo(0,-h);c.lineTo(0,h);c.stroke();c.strokeStyle=bg;c.lineWidth=len*.008;c.stroke(q);c.restore();
}
export function surfBack(c,W,H,t,n,beat){
 const pal=SURF[n%5],[bg,ink,hot,sun]=pal,z=Math.min(W,H),wide=W>H;
 c.fillStyle=bg;c.fillRect(0,0,W,H);
 /* sol gasto de estampa de camiseta */
 c.save();c.globalAlpha=.22;circle(c,W/2,H*.5,z*(.38+beat*.03),sun);c.fillStyle=bg;for(let i=0;i<8;i++)c.fillRect(0,H*.5+i*z*.042,W,z*(.004+i*.002));c.restore();
 const sway=Math.sin(t*1.3)*.025,len=H*(wide?.85:.46);
 const spots=[[[.02,.9,.38],[.17,.96,.22],[.98,.08,3.5]],[[.98,.9,-.38],[.83,.97,-.2],[.02,.08,2.7]],[[0,.86,.15],[1,.86,-.15],[.93,.03,4]]][n%3];
 spots.forEach(([x,y,r],i)=>board(c,W*x,H*y,len*(i?.85:1),r+sway*(i%2?-1:1),n+i*2,pal));
 /* adesivo redondo da estampa */
 c.save();c.translate(W*(n%2?.82:.18),H*(wide?.13:.09));c.rotate(-.2+sway*3);const r=z*.085;
 circle(c,0,0,r*1.12,'#fff6e0');circle(c,0,0,r,ink);circle(c,0,0,r*.72,sun);palm(c,0,r*.62,r/150,ink,sway*2);
 c.fillStyle='#fff6e0';c.font=r*.19+'px "Condensed",sans-serif';c.textAlign='center';
 [...'SURF SESSION • SURF SESSION • '].forEach((ch,i,a)=>{c.save();c.rotate(i/a.length*TAU+t*.3);c.fillText(ch,0,-r*.79);c.restore()});
 c.restore();
 c.fillStyle='#ffffff0d';for(let i=0;i<90;i++){c.fillRect((i*137.5)%W,(i*251.3)%H,z*.004,z*.02)}
}
const EARTH=[['#0d0b0a','#efe3c8','#c4471f','#d99a2b'],['#7a2412','#f4e7cc','#0d0b0a','#e8a63a'],['#e9dcc0','#14100d','#a8341a','#8a5a22']];
export const tribeColors=n=>EARTH[[0,0,1,0,2][n%5]];
export function tribalBack(c,W,H,t,n,beat){
 const [bg,ink,red,gold]=tribeColors(n),z=Math.min(W,H),u=z*.075;
 c.fillStyle=bg;c.fillRect(0,0,W,H);
 const k=z*(.2+beat*.025),sway=Math.sin(t*1.1)*.04;
 c.save();c.globalAlpha=.13+beat*.1;c.translate(W/2,H/2);c.rotate(t*.08+n);
 for(let i=0;i<6;i++){c.rotate(TAU/6);tribe(c,z*.12,0,z*.24,.25,red)}
 c.restore();
 for(const [x,y,r] of [[0,H,-.85],[W,H,Math.PI+.85],[0,0,.85],[W,0,Math.PI-.85]]){
  const f=x>0===y>0?-1:1,big=(n+(x>0)+(y>0))%2?1.25:.95;
  tribe(c,x,y,k*big*1.08,r+sway,red,f);tribe(c,x,y,k*big,r+sway,ink,f);
  tribe(c,x,y,k*big*.6,r+(y?-.5:.5)*(x?-1:1)-sway,gold,-f);
 }
}
