import {phraseState} from './caption.js';
import {photos} from './photos.js';
import {projectClock} from './clock.js';
import {signals} from './model.js';
import {oceanFrame} from './ocean.js';
const LEAD=.14;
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
 const state=phraseState(p,frame+Math.round(LEAD*p.fps)),t=frame/p.fps,natural=p.theme==='surf';
 const list=p.lines?.length?p.lines:String(p.captionText||'').split('\n').flatMap(s=>{const m=s.match(/^\s*([\d.]+)\s*\|\s*(.+)$/);return m?[{time:+m[1],text:m[2]}]:[]});
 const i=list.findLastIndex(l=>l.time<=state.t),line=list[i];
 const beat=signals(p.analysis,(p.start||0)+t).beat*(p.intensity??.8);
 const words=line?wordsOf(line):[];
 const big=words.length<=2&&words.every(w=>w.value.length<=6);
 const n=Math.max(0,i);
 const light=!natural&&!big&&[0,1,0,0,1,1,0,1][n%8]===1;
 c.save();c.textAlign='center';c.textBaseline='alphabetic';
 if(natural)scenery(c,W,H,t,n);
 else{
  c.fillStyle=light?'#f8f7f3':'#050505';c.fillRect(0,0,W,H);
 }
 const gap=line&&state.t-(line.end??line.time+4)>.6;
 if(!line||gap){
  /* pausa: mantém identidade, sem voltar ao vinil */
  c.fillStyle=natural?'#fff':light?'#111':'#f4f2ea';
  c.font=Math.min(W,H)*.075+'px '+HEAVY;c.fillText(String(p.title||'').toUpperCase(),W/2,H*.52+Math.sin(t)*H*.006,W*.8);
  c.font='italic '+Math.min(W,H)*.038+'px '+SERIF;c.fillText(p.artist||'',W/2,H*.57,W*.8);
  if(natural)oceanFrame(c,W,H,t,n,9);
  if(p.grain)film(c,W,H,t);c.restore();return;
 }
 const age=state.t-line.time;
 const dur=Math.max(.5,(line.end??line.time+3)-line.time),fast=words.length/dur>2.6;
 const variant=fast?[0,1,4][n%3]:[2,3,5,0,1][n%5];
 const rows=stack(words,big?5:W>H?16:11);
 const maxW=W*(big?.9:.82),maxH=H*(W>H?.84:natural?.54:.62);
 const metrics=rows.map((row,j)=>{
  const serif=natural&&(j+n)%3===1;
  const font=serif?(n%2?SCRIPT:SERIF):natural?['"Condensed",sans-serif',HEAVY,HEAVY][n%3]:HEAVY;
  const text=row.map(w=>w.value).join(' ');
  const shown=serif?text.toLowerCase():text.toUpperCase();
  c.font=(serif&&!(n%2)?'italic ':'')+'100px '+font;
  const size=Math.min(maxW/Math.max(1,c.measureText(shown).width)*100,H*(big?.62:.24),W*(big?.7:.36));
  return {row,serif,font,size};
 });
 const total=metrics.reduce((s,m)=>s+m.size*1.02,0),k=Math.min(1,maxH/total);
 const punch=1+(age/dur)*.035+(1-out(age/.16))*(big?.16:.05)+beat*(big?.025:.008);
 const left=(variant===2||!natural&&n%5===4)&&!big;
 if(!natural&&!big&&n%4===3){['#178a3a','#f2c81d','#c8202c'].forEach((col,k)=>{c.fillStyle=col;c.fillRect(0,H*(.9+k*.022),W*out((age-k*.05)/.3),H*.022)})}
 c.translate(W/2,H/2);c.scale(punch,punch);c.rotate(big?(n%2?.025:-.025):0);
 let y=-total*k/2;
 const hero=words.reduce((a,b)=>b.value.length>(a?.value.length||0)?b:a,null);
 const accent=ACCENTS[n%ACCENTS.length];
 metrics.forEach((m,j)=>{
  const size=m.size*k;y+=size*1.02;
  c.font=(m.serif&&!(n%2)?'italic ':'')+size+'px '+m.font;
  const texts=m.row.map(w=>m.serif?w.value.toLowerCase():w.value.toUpperCase());
  const space=c.measureText(' ').width,widths=texts.map(s=>c.measureText(s).width);
  const width=widths.reduce((a,b)=>a+b,0)+space*(texts.length-1);
  let x=left?-maxW/2:-width/2;
  m.row.forEach((w,q)=>{
   const local=state.t-w.at;
   if(local>=-.02){
    const e=out((local+.03)/.11);
    let color=big?(n%3===0?'#fff':accent):(w===hero&&n%3===2)?(natural?'#f7e11b':accent):light?'#080808':'#fafaf7';
    if(natural)color=w===hero||big?SEA[n%SEA.length]:'#f8f4e6';
    c.save();c.textAlign='left';
    const dx=variant===1?(j%2?1:-1)*(1-e)*W*.22:0;
    const dy=variant===0?(1-e)*size*.45:0;
    if(variant===2){c.translate(0,Math.sin(t*3+q+j)*size*.035+(1-e)*size*.5*Math.cos(q*1.4))}
    if(variant===4){const sc=1+(1-back(local/.22))*.6;c.translate(x+widths[q]/2,y);c.scale(sc,2-sc);c.translate(-x-widths[q]/2,-y)}
    if(variant===5){c.translate(x,y);c.transform(1,0,(1-e)*-.5,.3+.7*e,0,0);c.translate(-x,-y)}
    if(variant===3){c.beginPath();c.rect(x-size*.1,y-size*1.05,(widths[q]+size*.2)*e,size*1.35);c.clip()}
    if(natural){c.shadowColor='#041826cc';c.shadowBlur=size*.08;c.shadowOffsetY=size*.04}
    else if(!light&&color!=='#fafaf7'&&color!=='#fff'){c.shadowColor=color;c.shadowBlur=size*.16}
    c.globalAlpha=variant===3?1:e;
    if(big&&!natural){c.lineWidth=size*.012;c.strokeStyle=color;c.save();c.globalAlpha*=.35;c.strokeText(texts[q],x,y-size*.09*out(local/.4));c.restore()}c.fillStyle=color;if(natural){
     /* letra adesivo anos 2000: contorno marinho, filete branco e degradê */
     const px=x+dx,py=y+dy,q2=c.createLinearGradient(0,py-size*.8,0,py);
     q2.addColorStop(0,'#fff');q2.addColorStop(.48,color==='#f8f4e6'?'#d9fbff':color);q2.addColorStop(1,color==='#f8f4e6'?'#4fd8ff':color);
     c.lineJoin='round';c.strokeStyle='#06305c';c.lineWidth=size*.13;c.strokeText(texts[q],px,py+size*.025);
     c.shadowColor='transparent';c.strokeStyle='#fff';c.lineWidth=size*.045;c.strokeText(texts[q],px,py);
     c.fillStyle=q2;c.fillText(texts[q],px,py);
    }else c.fillText(texts[q],x+dx,y+dy);
    c.restore();
   }
   x+=widths[q]+space;
  });
 });
 c.restore();
 if(natural)oceanFrame(c,W,H,t,Math.floor(n/2),n%2?9:age,fast?1:.3);
 else if(n%6===5&&age<.3)tear(c,W,H,age/.3,light);
 if(p.grain)film(c,W,H,t);
}

function tear(c,W,H,u,light){
 const edge=W*1.08*(1-out(u));
 c.save();c.fillStyle=light?'#080808':'#f8f7f3';c.shadowColor='#0007';c.shadowBlur=W*.015;
 c.beginPath();c.moveTo(0,0);c.lineTo(edge,0);
 for(let j=1;j<=28;j++)c.lineTo(edge+Math.sin(j*91.7)*W*.018,H*j/28);
 c.lineTo(0,H);c.closePath();c.fill();c.restore();
}

function scenery(c,W,H,t,n){
 const ready=photos.filter(Boolean);
 c.fillStyle='#10201f';c.fillRect(0,0,W,H);
 if(ready.length){
  const shot=Math.floor(n/2),age=(t%40)/40,dir=shot%2?1:-1;
  fill(c,ready[shot%ready.length],W,H,1.1+(shot%3)*.06+age*.2,dir*W*.03*Math.sin(t*.22),H*.015*Math.sin(t*.17));
 }
 const g=c.createLinearGradient(0,0,0,H),tone=[['#0077e6a0','#00c8d890','#003f8fd0'],['#5b3fd0a0','#ff5f9a80','#00408fd0'],['#0096d8a0','#20d8b080','#00508ad0']][n%3];
 tone.forEach((col,i)=>g.addColorStop(i/2,col));c.fillStyle=g;c.fillRect(0,0,W,H);
 const sun=c.createRadialGradient(W*.8,H*.1,0,W*.8,H*.1,W*.8);sun.addColorStop(0,'#fff8');sun.addColorStop(1,'#fff0');c.fillStyle=sun;c.fillRect(0,0,W,H);
}
