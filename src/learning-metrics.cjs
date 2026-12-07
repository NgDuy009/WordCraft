function clampPercent(value){return Number.isFinite(value)?Math.max(0,Math.min(100,value)):0;}
function ratio(n,d){return d>0?clampPercent(n/d*100):0;}
function summarize(results){
 const total=results.length;let first=0,wrong=0,skipped=0,solved=0,assisted=0,bestStreak=0,streak=0;
 for(const r of results){
  if(r.skipped){skipped++;streak=0;}
  else if(r.firstCorrect&&r.correct){first++;streak++;bestStreak=Math.max(bestStreak,streak);}
  else {wrong++;streak=0;}
  if(r.correct&&!r.skipped)solved++;
  if(r.assisted)assisted++;
 }
 // Preserve the conventional rounding of accuracy, then apportion the remainder.
 const accuracy=Math.round(ratio(first,total));
 const remainder=total?100-accuracy:0, other=wrong+skipped;
 const wrongShare=other?Math.round(remainder*wrong/other):0;
 const rounded=[accuracy,wrongShare,remainder-wrongShare];
 return {total,first,wrong,skipped,solved,assisted,bestStreak,accuracy,shares:rounded};
}
function levelProgress(words,progress,levels){
 const counts=new Map(levels.map(l=>[l,{level:l,total:0,learned:0,mastered:0}]));
 for(const w of words){const item=counts.get(w.level);if(!item)continue;item.total++;const p=progress[w.id];if(p){item.learned++;if(p.status==='mastered')item.mastered++;}}
 return Array.from(counts.values()).map(v=>({...v,percent:ratio(v.learned,v.total),complete:v.total>0&&v.learned===v.total}));
}
function trailingStreak(results){let n=0;for(let i=results.length-1;i>=0;i--){const r=results[i];if(!r.firstCorrect||!r.correct||r.skipped)break;n++;}return n;}
module.exports={clampPercent,ratio,summarize,levelProgress,trailingStreak};
