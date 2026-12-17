import {phraseState} from './caption.js';
import {photos} from './photos.js';
import {projectClock} from './clock.js';
import {signals} from './model.js';
import {SURF,surfBack,tribalBack,tribeColors} from './themes.js';
const LEAD=0;
const SCRIPT='"Script","Display",cursive';
const SEA=['#ffd23c','#ff4f9a','#38e1ff','#ff8a1f','#5dffc0'];
const back=x=>{x=clamp(x)-1;return 1+x*x*(2.4*x+1.4)};

const clamp=x=>Math.max(0,Math.min(1,x));
const out=x=>1-(1-clamp(x))**4;
const inOut=x=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10)};
const HEAVY='"Heavy","Condensed",Impact,sans-serif';
const SERIF='"Display",Georgia,serif';
const ACCENTS=['#13d42c','#f7e11b','#e0142f','#f5185e'];
let grain;

export function paint(c,p,frame,cover){
 const W=c.canvas.width,H=c.canvas.height;
 let clipFrame=frame;
 if(p.open){
  const clock=projectClock(p,frame),cut=Math.min(3.45,p.open.first);
  if(clock.outputTime<cut){opening(c,p,W,H,clock.outputTime,cut,p.coverUrl?cover:null);return}
  clipFrame=clock.clipFrame;
 }
 lyrics(c,p,clipFrame,W,H,p.coverUrl?cover:null);
}

function film(c,W,H,t){
 if(!grain){
  grain=document.createElement('canvas');grain.width=grain.height=160;
  const g=grain.getContext('2d'),d=g.createImageData(160,160);
  let s=7;
  for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;d.data[i]=d.data[i+1]=d.data[i+2]=s&255;d.data[i+3]=16}
  g.putImageData(d,0,0);
 }
 const f=Math.floor(t*18);
 c.save();c.translate(-(f*53%160),-(f*31%160));c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,W+160,H+160);c.restore();
}

function fill(c,img,W,H,zoom=1,dx=0,dy=0){
 const k=Math.max(W/img.width,H/img.height)*zoom;
 c.drawImage(img,(W-img.width*k)/2+dx,(H-img.height*k)/2+dy,img.width*k,img.height*k);
}

function square(c,img,x,y,d){
 const m=Math.min(img.width,img.height);
 c.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,x,y,d,d);
}

function circle(c,r,color){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fillStyle=color;c.fill()}

/* Capa oficial -> disco sai de dentro dela -> gira -> aproxima e corta para a letra. */
function opening(c,p,W,H,t,cut,cover){
 const z=Math.min(W,H),d=Math.min(W*.6,H*.52),r=d*.485;
 const slide=back((t-.45)/1.15),enter=back(t/.6),push=out((t-(cut-.32))/.32);
 const cx=W/2-d*.23*slide,cy=H*.45;
 c.save();c.fillStyle='#0c0c0d';c.fillRect(0,0,W,H);
 if(cover){c.save();c.filter='blur('+Math.round(z*.06)+'px) saturate(1.15)';fill(c,cover,W,H,1.25+t*.025);c.restore();c.fillStyle='#000a';c.fillRect(0,0,W,H)}
 film(c,W,H,t);
 c.translate(W/2,cy);c.scale(1+.22*push,1+.22*push);c.translate(-W/2,-cy);
 c.globalAlpha=out(t/.3);
 c.translate(W/2,cy);c.scale(.82+.18*enter,.82+.18*enter);c.transform(1,(1-enter)*-.09,0,1,0,(1-enter)*z*.08);c.translate(-W/2,-cy);
 const speed=Math.abs(back((t-.41)/1.15)-slide);
 if(speed>.02)for(let k=3;k;k--){c.save();c.globalAlpha=.12;c.translate(cx+d*.49*slide-d*speed*k*.14,cy);circle(c,r,'#050506');c.restore()}
 c.save();c.translate(cx+d*.49*slide,cy);
 c.save();c.translate(r*.012,r*.012);circle(c,r,'#2a2b2e');c.restore();
 c.shadowColor='#000c';c.shadowBlur=z*.04;c.shadowOffsetY=z*.02;circle(c,r,'#050506');c.shadowColor='transparent';
 const spin=Math.max(0,t-.6)*3.5;
 c.save();c.rotate(spin);
 for(let q=.4,i=0;q<.97;q+=.0065,i++){c.beginPath();c.arc(0,0,r*q,0,Math.PI*2);c.lineWidth=r*(i%17?.0022:.007);c.strokeStyle=i%5?'#ffffff12':'#ffffff26';c.stroke()}
 circle(c,r*.34,'#b3202a');
 if(cover){c.save();c.beginPath();c.arc(0,0,r*.34,0,Math.PI*2);c.clip();square(c,cover,-r*.34,-r*.34,r*.68);c.restore()}
 circle(c,r*.025,'#000');
 c.restore();
 /* o reflexo fica parado: a luz não gira junto com o disco */
 if(c.createConicGradient){
  const g=c.createConicGradient(-.75,0,0);
  for(const [at,col] of [[0,'#fff0'],[.07,'#ffffff30'],[.15,'#fff0'],[.5,'#fff0'],[.45,'#7ab8ff14'],[.57,'#ffffff30'],[.65,'#fff0'],[1,'#fff0']])g.addColorStop(at,col);
  c.beginPath();c.arc(0,0,r*.99,0,Math.PI*2);c.arc(0,0,r*.35,0,Math.PI*2,true);c.fillStyle=g;c.fill();
 }
 c.restore();
 c.shadowColor='#000b';c.shadowBlur=z*.045;c.shadowOffsetX=z*.012;c.shadowOffsetY=z*.02;
 c.fillStyle='#222';c.fillRect(cx-d/2,cy-d/2,d,d);c.shadowColor='transparent';
 if(cover)square(c,cover,cx-d/2,cy-d/2,d);
 else{c.fillStyle='#ddd';c.textAlign='center';c.font=z*.03+'px sans-serif';c.fillText('Sem capa',cx,cy)}
 const sweep=cx-d+d*2*inOut((t-.7)/1.1);
 c.save();c.beginPath();c.rect(cx-d/2,cy-d/2,d,d);c.clip();
 const gl=c.createLinearGradient(sweep-d*.25,cy-d*.25,sweep+d*.25,cy+d*.25);gl.addColorStop(0,'#fff0');gl.addColorStop(.5,'#ffffff2e');gl.addColorStop(1,'#fff0');c.fillStyle=gl;c.fillRect(cx-d/2,cy-d/2,d,d);c.restore();
 c.strokeStyle='#ffffff40';c.lineWidth=z*.0015;c.strokeRect(cx-d/2,cy-d/2,d,d);
 const rise=out((t-.8)/.6);
 c.globalAlpha=rise;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';
 c.font=z*.085+'px '+HEAVY;c.fillText(String(p.title||'').toUpperCase(),W/2,cy+d/2+z*.1+(1-rise)*z*.04,W*.86);
 c.font='italic '+z*.042+'px '+SERIF;c.fillText(p.artist||'',W/2,cy+d/2+z*.18,W*.8);
 c.restore();
 const wipe=inOut((t-(cut-.2))/.2);if(wipe){c.fillStyle=p.theme==='surf'?'#0b2e4f':'#050505';c.fillRect(0,H*(1-wipe),W,H*wipe)}
}

function wordsOf(line){
 if(line?.words?.length)return line.words;
 const parts=String(line?.text||'').split(/\s+/).filter(Boolean);
 const span=Math.min(2.4,(line?.end??line?.time+3)-line?.time);
 return parts.map((value,i)=>({value,at:line.time+i*span/(parts.length+1)}));
}

/* linhas curtas de tamanhos diferentes, cada uma ajustada à largura */
function stack(words,limit){
 const rows=[];
 for(const w of words){
  const row=rows.at(-1),len=row?row.map(x=>x.value).join(' ').length:0;
  if(row&&len+w.value.length+1<=limit&&row.length<3)row.push(w);else rows.push([w]);
 }
 return rows;
}

function lyrics(c,p,frame,W,H,cover){
 const state=phraseState(p,frame);
 const list=p.lines?.length?p.lines:String(p.captionText||'').split('\n').flatMap(s=>{const m=s.match(/^\s*([\d.]+)\s*\|\s*(.+)$/);return m?[{time:+m[1],text:m[2]}]:[]});
 const i=state.i??-1,line=list[i],z=Math.min(W,H);
 const light=i>=0&&Math.floor(i/4)%2===1;
 const bg=light?'#f4efe4':'#151916',ink=light?'#20251e':'#f5f0e5',accent=light?'#80601e':'#e5bc59';
 c.save();c.fillStyle=bg;c.fillRect(0,0,W,H);
 // Clean, stable editorial composition; no noise, flashing or distortion.
 if(state.stage!=='lyric'||!line){c.restore();return}
 const words=wordsOf(line);
 if(!words.length){c.restore();return}
 const rows=stack(words,W>H?22:17);
 c.font='700 100px '+HEAVY;
 const widths=rows.map(row=>c.measureText(row.map(w=>w.value.toUpperCase()).join(' ')).width);
 const size=Math.min(z*.17,W*.82*100/Math.max(1,...widths),H*.50/(rows.length*1.14));
 const age=Math.max(0,state.t-line.time),enter=out(age/.13);
 c.font='700 '+size+'px '+HEAVY;c.textBaseline='middle';c.textAlign='left';
 c.globalAlpha=.65+.35*enter;
 const gap=size*1.14;
 rows.forEach((row,j)=>{
  const texts=row.map(w=>w.value.toUpperCase()),space=c.measureText(' ').width;
  const widths=texts.map(v=>c.measureText(v).width);
  let x=(W-widths.reduce((a,b)=>a+b,0)-space*(row.length-1))/2;
  const y=H*.49+(j-(rows.length-1)/2)*gap+(1-enter)*z*.009;
  row.forEach((w,k)=>{
   const active=state.t>=w.at&&state.t<(w.end??row[k+1]?.at??line.end??line.time+4);
   c.fillStyle=active&&line.words?.length?accent:ink;
   c.fillText(texts[k],x,y);x+=widths[k]+space;
  });
 });
 c.restore();
}

function tear(c,W,H,u,light){
 const edge=W*1.08*(1-out(u));
 c.save();c.fillStyle=light?'#080808':'#f8f7f3';c.shadowColor='#0007';c.shadowBlur=W*.015;
 c.beginPath();c.moveTo(0,0);c.lineTo(edge,0);
 for(let j=1;j<=28;j++)c.lineTo(edge+Math.sin(j*91.7)*W*.018,H*j/28);
 c.lineTo(0,H);c.closePath();c.fill();c.restore();
}

