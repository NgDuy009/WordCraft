const fold=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').trim();
const matchesWord=(w,term)=>fold(w.word).includes(term)||fold(w.vi).includes(term);

function searchTopics(topics,words,level,query){
 const term=fold(query);
 const groups=new Map(topics.map(topic=>[topic.id,[]]));
 for(const w of words){
  if(level==='all'||w.level===level)groups.get(w.topic)?.push(w);
 }
 const results=[];
 for(const topic of topics){
  const group=groups.get(topic.id);
  const named=!term||fold(topic.name).includes(term)||fold(topic.en).includes(term);
  const matches=named?group:group.filter(w=>matchesWord(w,term));
  if(matches.length||(named&&topic.owner))results.push({topic,words:matches,query:named?'':query.trim()});
 }
 return results;
}
module.exports={fold,matchesWord,searchTopics};
