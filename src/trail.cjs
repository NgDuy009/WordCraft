// Stable curriculum v1: default vocabulary only; custom words remain in free practice.
const catalog=require('../data/words.json');
const {visualFor,studyVisualFor,synonymFor}=require('./academy.cjs');
const {context,eligible}=require('./exercises.cjs');
const {optionsFor,overlap,shuffle}=require('./study-content.cjs');
const topics=require('./topics.cjs');
const LEVELS=['A1','A2','B1','B2','C1','C2'];
const themes=[['daily','family','food'],['school','work'],['travel','sport'],['health','emotion'],['nature','animal'],['technology','science'],['money','fashion','home'],['arts','culture'],['society','environment'],['general']];
const titles=['Khởi đầu & đời sống','Học tập & công việc','Đi xa & vận động','Sức khỏe & cảm xúc','Thế giới quanh ta','Khám phá kiến thức','Giao tiếp & lựa chọn','Văn hóa & biểu đạt','Kết nối & mở rộng','Chặng tổng hợp'];
const partTitles=['Khám phá','Nhận diện & kết nối','Nghe & phản xạ','Củng cố & vận dụng'];
const norm=v=>String(v||'').normalize('NFC').trim().toLowerCase();
const cmp=(a,b)=>a<b?-1:a>b?1:0;
function digest(ids){let h=2166136261;for(const c of [...ids].sort(cmp).join('\u001f')){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
function modeFor(level,u,p,b,ids){return `trail:v1:${level}:${u}:${p}:${b}:${digest(ids)}`;}
function isTrail(mode){return /^trail:v1:(A1|A2|B1|B2|C1|C2):\d+:\d+:\d+:[a-z0-9]+$/.test(mode||'');}
function trailLevel(mode){return isTrail(mode)?mode.split(':')[2]:null;}
function partition(items,count){return Array.from({length:count},(_,i)=>items.slice(Math.floor(i*items.length/count),Math.floor((i+1)*items.length/count)));}
const topicRank=t=>{const i=themes.findIndex(g=>g.includes(t));return i<0?9:i;};
function buildTrail(level,source=catalog){
 const words=source.filter(w=>w.level===level).slice().sort((a,b)=>topicRank(a.topic)-topicRank(b.topic)||cmp(a.topic,b.topic)||cmp(norm(a.word),norm(b.word))||cmp(a.id,b.id));
 if(!words.length)return [];
 return partition(words,10).map((unit,u)=>({id:`${level}-${u+1}`,number:u+1,title:unit.length?Object.entries(unit.reduce((a,w)=>(a[w.topic]=(a[w.topic]||0)+1,a),{})).sort((a,b)=>b[1]-a[1]||cmp(a[0],b[0])).slice(0,2).map(([id])=>topics.find(t=>t.id===id)?.name||id).join(' · '):titles[u],count:unit.length,parts:partition(unit,4).map((part,p)=>({number:p+1,title:partTitles[p],count:part.length,batches:Array.from({length:Math.ceil(part.length/10)},(_,b)=>{const items=part.slice(b*10,b*10+10);return {number:b+1,mode:modeFor(level,u+1,p+1,b+1,items.map(w=>w.id)),items};})}))}));
}
const trails=Object.fromEntries(LEVELS.map(l=>[l,buildTrail(l)]));
const batchesByMode=new Map(Object.values(trails).flatMap(us=>us.flatMap(u=>u.parts.flatMap(p=>p.batches.map(b=>[b.mode,b])))));
function validCompletion(p,batch=batchesByMode.get(p?.mode)){
 if(!batch||!p?.finished||!Array.isArray(p.items)||!Array.isArray(p.results)||p.index!==p.items.length||p.items.length!==batch.items.length||p.results.length!==p.items.length)return false;
 const expected=batch.items.map(w=>w.id).sort(cmp),actual=p.items.slice().sort(cmp);
 return expected.every((id,i)=>id===actual[i])&&p.results.every(r=>r?.correct===true&&!r.skipped);
}
function trailStatus(units,completed=[]){
 const done=new Set(completed);let open=true;
 return units.map(u=>{let n=0;const parts=u.parts.map(p=>{const batches=p.batches.map(b=>{const complete=done.has(b.mode),unlocked=open||complete;if(!complete)open=false;return {...b,complete,unlocked};});const complete=batches.length>0&&batches.every(b=>b.complete);if(complete)n++;return {...p,batches,complete,unlocked:batches.some(b=>b.unlocked)};});return {...u,parts,completedParts:n,percent:n*25,unlocked:parts.some(p=>p.unlocked),complete:n===4};});
}
const visualFamilies=[['athlete','run','walk','dance','sing','carry'],['open','close'],['smile','laugh','cry','afraid'],['consume','battery'],['century','age'],['ball','basketball'],['cup','tea','coffee'],['dish','plate','bowl'],['building','school','hospital','hotel','factory','tower','bank'],['bed','bedroom'],['bottle','water'],['cap','hat'],['sugar','salt'],['bus','truck'],['phone','computer','laptop']];
const visuallyClose=(a,b)=>visualFamilies.some(g=>g.includes(norm(a.word))&&g.includes(norm(b.word)));
function pictureOptions(word,pool,random=Math.random){
 if(!visualFor(word))return [];
 // Visual distractors must show a distinct object AND distinct meaning.
 const opts=optionsFor(word,pool.filter(w=>visualFor(w)&&(w.id===word.id||!visuallyClose(w,word))),'word',random);const seen=new Set();
 const distinct=opts.filter(w=>{const v=visualFor(w);if(!v||seen.has(v.word))return false;seen.add(v.word);return true;});const chosen=[word];for(const w of distinct){if(w.id!==word.id&&!chosen.some(x=>visuallyClose(x,w))){chosen.push(w);if(chosen.length===3)break;}}return shuffle(chosen,random);
}
// Text answers for pictogram prompts. Separate visually or semantically similar choices.
function visualWordOptions(word,pool,random=Math.random){
 const source=studyVisualFor(word);
 if(!source)return [];
 if(visualFor(word))return pictureOptions(word,pool,random);
 const entries=shuffle(pool,random);
 const choices=[word];
 const usedMotifs=new Set([source.motif||source.asset]);
 for(const sameTopic of [false,true]){
  for(const candidate of entries){
   if((candidate.topic===word.topic)!==sameTopic)continue;
   const picture=studyVisualFor(candidate);
   if(!picture)continue;
   const motif=picture.motif||picture.asset;
   if(usedMotifs.has(motif)||choices.some(w=>norm(w.word)===norm(candidate.word)||overlap(w.vi,candidate.vi)))continue;
   choices.push(candidate);
   usedMotifs.add(motif);
   if(choices.length===3)return shuffle(choices,random);
  }
 }
 return choices.length>=2?shuffle(choices,random):[];
}
function pairOptions(word,pool,random=Math.random){
 const nearby=pool.filter(w=>w.level===word.level);let opts=optionsFor(word,nearby,'vi',random);if(opts.length<2)opts=optionsFor(word,pool,'vi',random);
 return opts.length>=2?opts.slice(0,4):[];
}
function trailKinds(items,mode,pool=catalog){
 const part=Number(mode.split(':')[4]);const cycle=part===1?['meaning','reverse','listen']:part===2?['match_pairs','reverse','meaning']:part===3?['listen','reverse','typing']:['typing','match_pairs','truth','meaning'];
 return items.map((w,i)=>{const allowed=eligible(w,'mixed'),c=context(w),image=visualFor(w),syn=synonymFor(w);
 // Prioritize curated content rather than wasting an illustration or a real example on generic MCQ.
 const special=part===1?[...(image?['picture_choice']:[]),...(c?['pattern']:[]),...(syn?['synonym']:[])]:part===2?[...(c?['pattern','arrange']:[]),...(image?['visual']:[]),...(syn?['synonym']:[])]:part===3?[...(c?(i%3===0?['dictation','listen_arrange']:['listen_arrange','dictation']):[]),...(image?['picture_choice']:[]),...(syn?['synonym']:[])]:[...(c?(i%2?['translate_vi','reading','arrange']:['arrange','translate_vi','reading']):[]),...(syn?['synonym']:[]),...(image?['visual']:[])];
 if(!image&&studyVisualFor(w)&&i%3===0&&(part===2||part===4))special.push('visual');
 const candidates=[...special,...cycle.slice(i%cycle.length),...cycle.slice(0,i%cycle.length)];
 return candidates.find(k=>k==='picture_choice'?pictureOptions(w,pool,()=>.51).length>=2:k==='match_pairs'?pairOptions(w,pool,()=>.51).length>=2:k==='pattern'?!!c&&optionsFor(w,pool,'word',()=>.51).length>=2:allowed.includes(k))||'meaning';});
}
module.exports={LEVELS,trails,buildTrail,isTrail,trailLevel,modeFor,validCompletion,trailStatus,trailKinds,pictureOptions,visualWordOptions,pairOptions,batchesByMode};
