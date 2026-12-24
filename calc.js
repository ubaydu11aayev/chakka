const BUCKET_L=10;
// perMin: daqiqadagi tomchi, dropMl: bitta tomchi hajmi (ml)
function waste(perMin,dropMl){
  const day=perMin*dropMl*1440/1000;
  return {day,month:day*30,year:day*365,buckets:Math.round(day*365/BUCKET_L)};
}
// Bosish vaqtlaridan (ms) daqiqadagi tomchi soni; kamida 4 bosish kerak
function rateFromTaps(times){
  if(times.length<4)return null;
  const t=times.slice(-9),span=t[t.length-1]-t[0];
  return span>0?(t.length-1)*60000/span:null;
}
function fmt(n){
  const digits=n<100&&n%1?1:0,[a,b]=n.toFixed(digits).split('.');
  return a.replace(/\B(?=(\d{3})+$)/g,'\u00a0')+(b&&b!=='0'?','+b:'');
}
if(typeof module!=='undefined')module.exports={waste,rateFromTaps,fmt};
