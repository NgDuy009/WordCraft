const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const words=require('../data/words.json'),{aidFor,translationOptions,answerGuide}=require('../src/learning-aid.cjs'),{context,eligible,chooseKinds}=require('../src/exercises.cjs'),{visualFor,normalize}=require('../src/academy.cjs'),{trails,trailStatus,validCompletion,trailKinds,trailLevel}=require('../src/trail.cjs');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');const get=w=>words.find(x=>x.word===w);
test('Progress receives navigate from Shell and sends each level to TrailScreen; level switch preserves parent route',()=>{
 const a=read('App.js'),t=read('src/TrailScreen.js');assert.match(a,/function Progress\(\{start,navigate\}\)/);assert.ok(a.includes('<Progress start={start} navigate={nav}/>'));assert.ok(a.includes("onLevel={l=>navigate('trail',l)}"));assert.ok(a.includes("name:'trail',level,returnTo:route.name==='trail'"));assert.ok(a.includes("onLevel={l=>nav('trail',l)}"));assert.ok(t.includes("{initialLevel='A1',start,back,resume,free,onLevel}"));assert.ok(t.includes('onLevel?.(l)'));for(const l of ['A1','A2','B1','B2','C1'])assert.equal(trails[l].length,10);assert.equal(trails.C2.length,0);
});
test('Every bundled word resolves to its exact-sense local illustration',()=>{
 const counts={image:0,mnemonic:0};
 const registry=read('src/mnemonic-assets.js');
 for(const w of words){
  const aid=aidFor(w);
  assert.ok(Object.hasOwn(counts,aid.kind),w.word);
  counts[aid.kind]++;
  assert.equal(aid.vi,w.vi);
  assert.equal(aid.word,w.word);
  if(aid.kind==='image')assert.equal(aid.asset,visualFor(w).asset);
  else {
   assert.equal(visualFor(w),null);
   assert.ok(registry.includes(JSON.stringify(w.word)+": () => require('../assets/mnemonics/"+aid.asset+"')"),w.word);
   const file=fs.readFileSync(path.join(__dirname,'../assets/mnemonics',aid.asset));
   assert.equal(file.subarray(1,4).toString(),'PNG');
   assert.equal(file.readUInt32BE(16),192);
   assert.equal(file.readUInt32BE(20),192);
  }
  assert.equal(aidFor({...w,vi:'nghĩa khác hoàn toàn'}).kind,'concept');
 }
 assert.deepEqual(counts,{image:232,mnemonic:3292});
 assert.deepEqual(aidFor({word:'unknown',vi:'một nghĩa mới'}),{kind:'concept'});
});
test('Specific screenshot terms have new correct-sense pictures and bilingual context',()=>{
 for(const k of ['brush','century','create','consume','athlete']){const w=get(k);assert.ok(visualFor(w));assert.ok(context(w));assert.ok(fs.existsSync(path.join(__dirname,'../assets/illustrations',visualFor(w).asset)));}
 assert.equal(get('brush').vi,'chải');assert.equal(get('brush').pos,'verb');assert.match(get('brush').definition,/^To move a brush/);assert.equal(context(get('athlete')).sentence,'The athlete trains every day.');assert.equal(context(get('athlete')).vi,'Vận động viên tập luyện mỗi ngày.');
});
test('New sentence translation has exactly one intended answer and distinct options for all 162 contexts',()=>{
 const pool=words.filter(context);assert.equal(pool.length,162);for(const w of pool){for(const random of [()=>0,()=>.45,()=>.99]){const opts=translationOptions(w,pool,random);assert.equal(opts.length,4);assert.equal(opts.filter(o=>o.id===w.id).length,1);assert.equal(opts.find(o=>o.id===w.id).text,context(w).vi);assert.equal(new Set(opts.map(o=>normalize(o.text))).size,4);assert.ok(opts.every(o=>o.text===context(pool.find(x=>x.id===o.id)).vi));}assert.ok(eligible(w,'mixed').includes('translate_vi'));}assert.ok(chooseKinds(pool,'translate_vi').every(k=>k==='translate_vi'));assert.deepEqual(translationOptions({word:'xyz',vi:'xyz'},pool),[]);
});
test('Answer guide reveals correct sentence, bilingual meaning, truth and pair answers',()=>{
 const w=get('athlete'),ctx=context(w);for(const kind of ['arrange','listen_arrange','dictation','dialogue','pattern','translate_vi']){const g=answerGuide({word:w,kind,ctx});assert.equal(g.en,ctx.sentence);assert.equal(g.vi,ctx.vi);}assert.equal(answerGuide({word:w,kind:'truth',pair:{isTrue:false}}).title,'Đáp án: Sai (False)');assert.equal(answerGuide({word:w,kind:'truth',pair:{isTrue:true}}).title,'Đáp án: Đúng (True)');const p=answerGuide({word:w,kind:'match_pairs',pairs:[w,get('brush')]});assert.deepEqual(p.pairs.map(x=>x.vi),[w.vi,'chải']);assert.equal(answerGuide({word:get('buy'),kind:'synonym',synonym:{answer:'purchase'}}).en,'buy ≈ purchase');
});
test('Viewing the answer is skipped, never a correct completion; retry in trail restores full original batch',()=>{
 const b=trails.A1[0].parts[0].batches[0];const p={mode:b.mode,finished:true,index:b.items.length,items:b.items.map(w=>w.id),results:b.items.map(()=>({correct:true,skipped:false}))};assert.ok(validCompletion(p));p.results[0]={correct:false,skipped:true};assert.equal(validCompletion(p),false);assert.equal(trailStatus(trails.A1,[])[0].percent,0);const ui=read('src/StudyScreen.js');assert.ok(ui.includes('async function skip(){await resolve(false,true);}'));assert.ok(ui.includes('Xem đáp án đúng'));assert.ok(ui.includes('correct:ok&&!skipped,skipped'));assert.ok(ui.includes('retry={list=>restart(isTrail(mode)?items:list)}'));
});
test('Feedback is reachable in scroll, does not hide input and retains exact visual after reveal',()=>{
 const ui=read('src/StudyScreen.js');assert.ok(ui.includes('onLayout={e=>{feedbackY.current=e.nativeEvent.layout.y;scrollFeedback();}}'));assert.ok(ui.includes('scroll.current?.scrollTo?.'));assert.ok(ui.includes('!reveal&&!inputMode&&wrongCount>0'));assert.ok(ui.includes('<WordVisual word={word} size={72} study/>'));assert.ok(ui.includes('label="Xem đáp án"'));assert.ok(ui.includes('focusScroll.reveal()'));assert.ok(ui.includes('clearTimeout(scrollTimer.current)'));
});
test('Bundled correction migrates only default words and keeps existing schema, package and cloud identity',()=>{
 const db=read('src/db.js');assert.ok(db.includes("'sense_seed'"));assert.ok(db.includes('UPDATE words SET pos=?,definition=? WHERE id=? AND owner IS NULL'));assert.ok(db.includes('wordcraft-v1.db'));const app=JSON.parse(read('app.json')).expo;assert.equal(app.android.package,'com.wordcraft.vocabulary');assert.equal(app.ios.bundleIdentifier,'com.wordcraft.vocabulary');assert.equal(app.android.versionCode,4);assert.equal(app.version,'1.3.0');assert.equal(JSON.parse(read('package-lock.json')).packages[''].version,'1.3.0');assert.ok(read('src/sync-db.js').includes("kind='lesson'"));
});
test('All existing 480 batch identifiers are unique and remain CEFR-compatible; translation exercises appear in trail',()=>{
 const all=Object.values(trails).flatMap(us=>us.flatMap(u=>u.parts.flatMap(p=>p.batches)));assert.equal(all.length,480);assert.equal(new Set(all.map(b=>b.mode)).size,480);let found=false;for(const b of all){assert.ok(b.items.every(w=>w.level===trailLevel(b.mode)));if(Number(b.mode.split(':')[4])===4&&b.items.some(context)){const k=trailKinds(b.items,b.mode,words);if(k.includes('translate_vi'))found=true;}}assert.ok(found);
});

test('All contextual listening/reading passages have a complete authored Vietnamese translation',()=>{const {sentenceTask}=require('../src/academy.cjs'),{arrangeTiles}=require('../src/exercises.cjs');for(const w of words.filter(context)){const c=context(w),t=sentenceTask(c,arrangeTiles);assert.ok(t.passageTranslation&&t.passageTranslation.includes('\n'));assert.ok(t.passageTranslation.endsWith(c.vi));assert.equal(t.passageTranslation.split('\n').length,t.passage.split('\n').length);}assert.ok(read('src/StudyScreen.js').includes('arrange.passageTranslation||ctx.vi'));});
