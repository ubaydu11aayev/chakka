const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
let times=[],timer;
function update(){
  const rate=+$('rate').value,w=waste(rate,+$('drop').value),price=+$('price').value;
  $('rateOut').textContent=rate;
  $('year').textContent=fmt(Math.round(w.year));$('day').textContent=fmt(w.day);$('month').textContent=fmt(Math.round(w.month));
  $('buckets').textContent=fmt(w.buckets);
  $('cost').textContent=price>0?`Bir yilda ${fmt(Math.round(w.year/1000*price))} so‘m`:'';
  drawBuckets(w.buckets);
}
function drawBuckets(n){
  const c=$('grid'),width=c.clientWidth,cell=width<600?15:22,cols=Math.floor(width/cell),h=Math.max(1,Math.ceil(n/cols))*cell,dpr=devicePixelRatio||1;
  c.style.height=h+'px';c.width=Math.round(width*dpr);c.height=Math.round(h*dpr);
  const x=c.getContext('2d');x.scale(dpr,dpr);x.fillStyle='#d9f3ea';
  const s=cell*.7;x.beginPath();
  for(let i=0;i<n;i++){const a=i%cols*cell,b=Math.floor(i/cols)*cell+2;x.moveTo(a,b);x.lineTo(a+s,b);x.lineTo(a+s*.8,b+s);x.lineTo(a+s*.2,b+s);x.closePath()}
  x.fill();c.setAttribute('aria-label',`${n} ta 10 litrli chelak`);
}
const still=matchMedia('(prefers-reduced-motion: reduce)');
function drip(){
  clearTimeout(timer);
  timer=setTimeout(drip,60000/+$('rate').value);
  if(still.matches||document.hidden)return;
  const p=document.createElementNS(NS,'path');p.setAttribute('d','M266 236c-5 13-12 19-12 28a12 12 0 0 0 24 0c0-9-7-15-12-28z');$('drops').append(p);
  p.animate([{transform:'translateY(-26px)'},{transform:'translateY(0)',offset:.25,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'translateY(420px)'}],{duration:800}).onfinish=()=>p.remove();
}
$('tap').onclick=e=>{
  const t=e.timeStamp;if(times.length&&t-times[times.length-1]>15000)times=[];
  times.push(t);const r=rateFromTaps(times);
  if(r===null){$('taps').textContent=`${times.length} ta tomchi. Yana ${4-times.length} marta bosing.`;return}
  const v=Math.min(200,Math.max(1,Math.round(r)));$('rate').value=v;
  $('taps').textContent=r>200?'Juda tez: bu endi tomchi emas, oqim. Idish usulida o‘lchang.':`O‘lchandi: bir daqiqada ${v} tomchi. Bosishda davom etsangiz, aniqroq bo‘ladi.`;
  update();drip();
};
$('rate').oninput=()=>{times=[];$('taps').textContent='Marom qo‘lda tanlandi.';update();drip()};
$('drop').onchange=$('price').oninput=update;
const glass=()=>{const ml=+$('ml').value;$('mlOut').textContent=ml>0?`Bir yilda ${fmt(Math.round(ml*144*365/1000))} litr`:'Yig‘ilgan suv miqdorini kiriting.'};
$('ml').oninput=glass;
let lastW=0;new ResizeObserver(([e])=>{if(e.contentRect.width!==lastW){lastW=e.contentRect.width;update()}}).observe($('grid'));
update();glass();drip();
