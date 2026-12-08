const test=require('node:test');
const assert=require('node:assert/strict');
const words=require('../data/words.json');
const topics=require('../src/topics.cjs');
const {studyVisualFor,pathStages}=require('../src/academy.cjs');
const {visualWordOptions}=require('../src/trail.cjs');
const {eligible}=require('../src/exercises.cjs');

test('Each populated topic and CEFR level exposes its entire visual vocabulary',()=>{
 for(const topic of topics){
  const pool=words.filter(w=>w.topic===topic.id);
  assert.ok(pool.length>0);
  for(const level of ['all','A1','A2','B1','B2','C1','C2']){
   const expected=pool.filter(w=>level==='all'||level===w.level);
   const stage=pathStages(pool,{},level,10,0,()=>false).stages.find(s=>s.id==='visual');
   assert.equal(stage.count,expected.length,topic.id+' '+level);
   assert.ok(expected.every(studyVisualFor));
  }
 }
});

test('Every mnemonic can be practised with one correct, distinct answer',()=>{
 const {overlap}=require('../src/study-content.cjs');
 const byLevel=Object.groupBy(words,w=>w.level);
 for(const w of words){
  assert.deepEqual(eligible(w,'visual'),['visual']);
  const choices=visualWordOptions(w,byLevel[w.level],()=>0.39);
  // Direct picture choices can draw distractors from other levels in the real session.
  const options=choices.length>1?choices:visualWordOptions(w,words,()=>0.39);
  assert.ok(options.length>=2,w.word);
  assert.equal(options.filter(x=>x.id===w.id).length,1,w.word);
  assert.equal(new Set(options.map(x=>x.word)).size,options.length,w.word);
  for(const other of options.filter(x=>x.id!==w.id))assert.ok(!overlap(other.vi,w.vi),w.word);
 }
 const sample=words.find(w=>w.word==='abandon');
 assert.deepEqual(visualWordOptions(sample,[sample]),[]);
 for(const p of ['constructor','__proto__','toString'])assert.equal(studyVisualFor({word:p,vi:p}),null);
});

test('Topic search works without accents, applies the level first and opens the matching words',()=>{
 const {searchTopics,fold,matchesWord}=require('../src/catalog-search.cjs');
 const term='khuyu tay';
 const selected=searchTopics(topics,words,'all',term);
 assert.ok(selected.some(group=>group.words.some(w=>w.word==='elbow')));
 assert.ok(selected.every(group=>group.query===term&&group.words.every(w=>matchesWord(w,fold(term)))));
 assert.deepEqual(searchTopics(topics,words,'C2',''),[]);
 assert.equal(searchTopics(topics,words,'all','am thuc').find(x=>x.topic.id==='food').query,'');
 assert.equal(searchTopics(topics,words,'all','').flatMap(t=>t.words).length,words.length);
});

test('Upgrade refreshes corrected meanings and preserves progress, personal words and favorites',async()=>{
 const {DatabaseSync}=require('node:sqlite');
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const raw=new DatabaseSync(':memory:');
 const adapter={execAsync:q=>raw.exec(q),runAsync:(q,...v)=>raw.prepare(q).run(...v),getFirstAsync:(q,...v)=>raw.prepare(q).get(...v),
  async withExclusiveTransactionAsync(fn){raw.exec('BEGIN');try{await fn(adapter);raw.exec('COMMIT');}catch(e){raw.exec('ROLLBACK');throw e;}}};
 const deps={words,topics,visualSenseUpdates:require('../data/visual-sense-updates.json'),SQLite:{openDatabaseAsync:()=>adapter}};
 const src=fs.readFileSync(path.join(__dirname,'../src/db.js'),'utf8').replace(/^import .*;$/gm,'').replace(/export /g,'');
 // Create a separate JS module instance for each launch, over the same SQLite store.
 const launch=()=>vm.runInNewContext(src+'\ndatabase()',{...deps});
 try{
  await launch();
  raw.exec("INSERT INTO users(id,email,name,salt,hash) VALUES('u','local@example.org','U','',''); INSERT INTO favorites VALUES('u','w:bend'); INSERT INTO progress VALUES('u','w:bend',2.5,4,2,9876,'learning',3,2,100); UPDATE words SET vi='bᮣu' WHERE id='w:bend'; INSERT INTO words SELECT 'custom-bend',topic,word,'nghĩa người học',level,pos,definition,'u' FROM words WHERE id='w:bend'; DELETE FROM meta WHERE key='visual_senses';");
  await launch();await launch();
  assert.equal(raw.prepare("SELECT vi FROM words WHERE id='w:bend'").get().vi,'uốn cong');
  assert.equal(raw.prepare("SELECT vi FROM words WHERE id='custom-bend'").get().vi,'nghĩa người học');
  assert.equal(raw.prepare("SELECT seen FROM progress WHERE word_id='w:bend'").get().seen,3);
  assert.equal(raw.prepare('SELECT COUNT(*) AS n FROM favorites').get().n,1);
  const restored=raw.prepare('SELECT * FROM words WHERE owner IS NULL').all();
  assert.equal(restored.length,words.length);
  assert.ok(restored.every(studyVisualFor));
 }finally{raw.close();}
});

test('Offline gallery references the same picture, translation, level and topic as the app for every row',()=>{
 const fs=require('node:fs'),path=require('node:path');
 const html=fs.readFileSync(path.join(__dirname,'../Tu_dien_hinh_anh.html'),'utf8');
 const data=JSON.parse(html.match(/<script type="application\/json" id="catalog">([\s\S]*?)<\/script>/)[1]);
 assert.equal(Object.keys(data.topics).length,topics.length);
 const items=new Map(data.words.map(w=>[w.en,w]));
 assert.equal(items.size,words.length);
 for(const w of words){
  const item=items.get(w.word),v=studyVisualFor(w);
  assert.equal(item.vi,w.vi);assert.equal(item.topic,w.topic);assert.equal(item.level,w.level);
  assert.equal(item.img,'assets/'+(v.motif?'mnemonics':'illustrations')+'/'+v.asset);
 }
});
