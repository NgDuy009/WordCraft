const fs=require('node:fs');const path=require('node:path');const topics=require('../src/topics.cjs');
const root=path.join(__dirname,'..');const dest=path.join(root,'data','words.json');
const URL='https://raw.githubusercontent.com/dnizfor/vocabulary-flashcard-dataset/main/data/data.json';
const senseUpdates=require('../data/visual-sense-updates.json');
const pictures={...require('../data/visuals.json'),...require('../data/mnemonics.json')};
const starter=fs.readFileSync(path.join(root,'data','starter.txt'),'utf8').trim().split(/\r?\n/).flatMap(line=>{const [topic,level,body]=line.trim().split('|');return body.split(';').map(pair=>{const [word,vi]=pair.split('=');return {word,vi,level,topic,pos:'',definition:''};});});
function normalize(s){return String(s||'').trim().toLowerCase().replace(/\s+/g,' ');}
function topicFor(word,definition){const exact=starter.find(x=>normalize(x.word)===word);if(exact)return exact.topic;let best='general',max=0;for(const t of topics){if(!t.keywords)continue;let score=0;for(const k of t.keywords.split('|')){const re=new RegExp('\\b'+k+'(?:s|es|ed|ing)?\\b','i');if(re.test(word))score+=8;if(re.test(definition))score+=1;}if(score>max){best=t.id;max=score;}}return best;}
function build(raw=[]){const map=new Map();for(const s of starter){const key=normalize(s.word);if(!map.has(key))map.set(key,{...s,word:key,id:'w:'+key});}
for(const x of raw){const word=normalize(x.word);const vi=x.translations?.find(t=>t.language==='vi')?.translation?.trim();if(!word||!vi)continue;const old=map.get(word);if(old){if(!old.definition){old.definition=x.mean||'';old.pos=x.type||'';}continue;}map.set(word,{id:'w:'+word,word,vi,level:['A1','A2','B1','B2','C1','C2'].includes(x.level)?x.level:'B1',pos:x.type||'',definition:x.mean||'',topic:topicFor(word,x.mean||'')});}
for(const row of map.values()){
 Object.assign(row,senseUpdates[row.id]||{});
 const entry=Object.hasOwn(pictures,row.word)?pictures[row.word]:null;
 if(!entry||normalize(entry.vi)!==normalize(row.vi))throw Error('Thiếu minh họa khớp nghĩa: '+row.word+' / '+row.vi);
}
return [...map.values()].sort((a,b)=>a.level.localeCompare(b.level)||a.word.localeCompare(b.word));}
async function main(){let raw=[];if(process.argv.includes('--starter')){fs.writeFileSync(dest,JSON.stringify(build()));console.log('Starter:',build().length);return;}try{const local=process.argv[2];if(local)raw=JSON.parse(fs.readFileSync(local,'utf8'));else {const res=await fetch(URL,{signal:AbortSignal.timeout(60000)});if(!res.ok)throw Error('HTTP '+res.status);raw=await res.json();}if(!Array.isArray(raw)||raw.length<3000)throw Error('Nguồn dữ liệu không đầy đủ');const rows=build(raw);if(rows.length<3000||rows.length>4000)throw Error('Số mục sau loại trùng ngoài khoảng: '+rows.length);fs.writeFileSync(dest,JSON.stringify(rows));console.log('Imported '+rows.length+' unique entries.');}catch(e){console.error('Không nhập được bộ đầy đủ: '+e.message+'\nBộ hiện tại được giữ nguyên. Chạy npm run data khi có mạng, hoặc node scripts/import-vocabulary.cjs đường_dẫn_data.json');process.exitCode=1;}}
main();
