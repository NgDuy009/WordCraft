const DAY=86400000;
function schedule(previous, rating, now=Date.now()) {
 if(![0,1,2,3].includes(rating))throw new Error('Invalid rating');
 const old=previous||{};let ease=Math.max(1.3,old.ease||2.5), interval=old.interval_days||0, streak=old.streak||0;
 if(rating===0){ease=Math.max(1.3,ease-.2);return {ease,interval_days:0,streak:0,due_at:now+10*60000,status:'learning'};}
 if(rating===1){ease=Math.max(1.3,ease-.15);interval=Math.max(1,Math.round(interval*1.2));streak=0;}
 if(rating===2){interval=streak===0?1:streak===1?3:Math.max(1,Math.round(interval*ease));streak++;}
 if(rating===3){ease+=.15;interval=streak===0?4:Math.max(4,Math.round(interval*ease*1.3));streak++;}
 interval=Math.min(365,interval);return {ease,interval_days:interval,streak,due_at:now+interval*DAY,status:interval>=21&&streak>=3?'mastered':'learning'};
}
function shuffle(a, random=Math.random){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function choices(word,pool,field='vi'){const seen=new Set([word[field].trim().toLowerCase()]);const out=[word];for(const item of shuffle(pool)){const key=item[field]?.trim().toLowerCase();if(key&&!seen.has(key)&&item.id!==word.id){seen.add(key);out.push(item);if(out.length===4)break;}}return shuffle(out);}
module.exports={schedule,shuffle,choices,DAY};
