/* Ocean 2000: água brilhante, hibiscos, bolhas e brilhos, como adesivos de marca de surf. Só nas bordas. */
const cache=new Map(),TAU=Math.PI*2;
const grad=(g,y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
function shape(g,d,fill,line,width){const q=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(q)}if(line){g.strokeStyle=line;g.lineWidth=width;g.stroke(q)}}
function flower(g,x,y,r,a,b){
 g.save();g.translate(x,y);
 for(let i=0;i<5;i++){g.save();g.rotate(i*TAU/5);const q=g.createRadialGradient(0,0,0,0,-r*.5,r);q.addColorStop(0,b);q.addColorStop(1,a);
  shape(g,`M0 0C${-r*.9} ${-r*.3} ${-r*.75} ${-r*1.15} ${-r*.2} ${-r}Q0 ${-r*.82} ${r*.22} ${-r}C${r*.8} ${-r*1.12} ${r*.9} ${-r*.3} 0 0Z`,q,'#fff',r*.07);g.restore()}
 g.rotate(.6);shape(g,`M0 0Q${r*.25} ${-r*.35} ${r*.62} ${-r*.52}`,null,'#ffe24a',r*.09);
 g.fillStyle='#ffe24a';for(const [px,py] of [[.62,-.52],[.72,-.42],[.52,-.66],[.7,-.62]]){g.beginPath();g.arc(px*r,py*r,r*.07,0,TAU);g.fill()}
 g.restore();
}
function bubble(g,x,y,r){
 const q=g.createRadialGradient(x-r*.3,y-r*.35,0,x,y,r);q.addColorStop(0,'#ffffffd0');q.addColorStop(.4,'#aef4ff30');q.addColorStop(1,'#7fe8ff90');
 g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle='#ffffffb0';g.lineWidth=2;g.stroke();
}
function star(g,x,y,r){shape(g,`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`,'#fff')}
function wave(g){
 shape(g,'M0 400V90C90 40 200 60 235 130C255 175 220 215 180 196C215 180 195 135 150 145C100 160 110 260 190 310C250 345 340 340 400 400Z',grad(g,50,400,'#38e1ff','#0057c2'),'#fff',11);
 shape(g,'M0 400V190C60 150 120 180 120 230C120 310 200 360 300 400Z',grad(g,170,400,'#8ffcf0','#00a7d6'),'#fff',8);
 shape(g,'M0 400V290C60 265 110 300 140 345Q175 385 220 400Z',grad(g,270,400,'#fff','#7fe6ff'));
 shape(g,'M20 125C90 75 175 85 210 135',null,'#ffffffb8',13);shape(g,'M18 170C50 135 80 125 110 128',null,'#ffffff80',7);
 for(const [x,y,r] of [[232,92,17],[262,132,10],[205,62,8],[270,180,6],[150,40,12]])bubble(g,x,y,r);
 star(g,92,92,22);star(g,292,235,14);
}
function flowers(g){
 g.fillStyle='#08a86b';for(const [x,y,a] of [[150,330,-.5],[60,235,-1.4],[215,385,.1]]){g.save();g.translate(x,y);g.rotate(a);shape(g,'M0 0Q60 -55 140 0Q60 50 0 0Z','#12b97a','#fff',5);shape(g,'M5 0H125',null,'#d5ffe9',3);g.restore()}
 flower(g,95,310,100,'#ff2f86','#ff9ac2');flower(g,225,362,62,'#ff7a1a','#ffd23c');flower(g,45,190,46,'#ffffff','#ffd9ea');
 for(const [x,y,r] of [[190,230,14],[235,265,8],[130,165,9]])bubble(g,x,y,r);star(g,250,300,18);
}
function sunset(g){
 ['#ff2f86','#ff7a1a','#ffd23c','#38e1ff','#0057c2'].forEach((col,i)=>{g.strokeStyle=col;g.lineWidth=27;g.beginPath();g.arc(0,400,300-i*30,-Math.PI/2,0);g.stroke()});
 g.strokeStyle='#fff';g.lineWidth=7;g.beginPath();g.arc(0,400,316,-Math.PI/2,0);g.stroke();
 flower(g,70,330,62,'#ff2f86','#ff9ac2');star(g,260,130,26);star(g,330,210,14);
}
const DRAW={wave,flowers,sunset};
function sprite(kind,size){
 const key=kind+size;
 if(!cache.has(key)){const cv=document.createElement('canvas');cv.width=cv.height=size;const g=cv.getContext('2d');g.scale(size/400,size/400);g.lineJoin=g.lineCap='round';DRAW[kind](g);if(cache.size>12)cache.clear();cache.set(key,cv)}
 return cache.get(key);
}
/* canto: 0 inf.esq, 1 inf.dir, 2 sup.dir, 3 sup.esq */
const SETS=[[['wave',0,1.1],['flowers',2,.8]],[['wave',1,1.1],['sunset',3,.8]],[['flowers',0,1],['wave',2,.8]],[['sunset',1,1],['flowers',3,.75]],[['wave',0,.95],['wave',1,.8],['flowers',2,.65]],[['flowers',1,1],['wave',3,.75]]];
export function oceanFrame(c,W,H,t,n,age,drive=.5){
 const z=Math.min(W,H),u=Math.min(1,age/.45),enter=1+2.6*(u-1)**3+1.6*(u-1)**2;
 SETS[n%6].forEach(([kind,corner,k],j)=>{
  const s=Math.round(z*.43*k),right=corner===1||corner===2,top=corner>1,hide=(1-enter)*s*.6;
  c.save();c.translate(right?W+hide:-hide,top?-hide:H+hide);c.scale(right?-1:1,top?-1:1);
  c.rotate(Math.sin(t*(1.2+drive)+j*2)*.035);
  c.drawImage(sprite(kind,s),-s*.04,-s*.96);
  c.restore();
 });
 for(let i=0;i<7;i++){
  const x=(i%2?.94:.06)*W+Math.sin(t+i*3)*z*.02,y=H-((t*.07*(1+i%3*.3)+i*.143)%1)*H,r=z*(.008+(i%3)*.005);
  bubble(c,x,y,r);
 }
}
