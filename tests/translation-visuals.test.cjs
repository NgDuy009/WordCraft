const test = require('node:test');
const assert = require('node:assert/strict');
const words = require('../data/words.json');
const daily = require('../data/daily-sentences.json');
const {chooseKinds, eligible} = require('../src/exercises.cjs');
const {translationFor, translationOptions, sentencesAtLevel, planTranslation} = require('../src/translation.cjs');
const {answerGuide, aidFor} = require('../src/learning-aid.cjs');
const {automaticCard} = require('../src/automatic-visual.cjs');
const {visualWordOptions} = require('../src/trail.cjs');
const {createPronouncer} = require('../src/pronunciation.cjs');
const fs = require('node:fs');
const path = require('node:path');

test('Every CEFR level has 12 new illustrated situations and a playable lesson in both directions', () => {
  const byId = new Map(words.map(word => [word.id, word]));
  const pool = sentencesAtLevel(words);
  for (const level of ['A1','A2','B1','B2','C1','C2']) {
    const choices = sentencesAtLevel(words, level);
    assert.equal(choices.filter(word => translationFor(word).scene).length, 12);
    assert.ok(choices.every(word => translationFor(word).level === level));
    const lesson = planTranslation(choices, {}, [], 10);
    assert.equal(new Set(lesson.map(word => word.id)).size, 10);
    assert.ok(lesson.filter(w => translationFor(w).scene).length >= 5);
    for (const kind of ['translate_vi','translate_en']) {
      // Rehydrate using the same dictionary IDs stored in the real lesson checkpoint.
      const saved = JSON.parse(JSON.stringify({mode:kind,items:lesson.map(w=>w.id),kinds:chooseKinds(lesson,kind),index:2}));
      const resumed = saved.items.map(id=>byId.get(id));
      assert.equal(translationFor(resumed[saved.index]).level, level);
      assert.ok(saved.kinds.every(k=>k===kind));
      for (const word of choices) {
        const ctx = translationFor(word);
        const answers = translationOptions(word,pool,()=>.4,kind);
        const guide = answerGuide({word,kind,ctx});
        assert.equal(answers.length,4);
        assert.equal(new Set(answers.map(a=>a.text)).size,4);
        assert.equal(answers.filter(a=>a.id===word.id).length,1);
        assert.equal(answers.find(a=>a.id===word.id).text, kind==='translate_vi'?guide.vi:guide.en);
        for (const answer of answers) {
          const source=translationFor(byId.get(answer.id));
          assert.equal(source.level,level);
          assert.equal(answer.text,kind==='translate_vi'?source.vi:source.sentence);
        }
      }
    }
  }
  for (const [word,entry] of Object.entries(daily)) {
    assert.equal(byId.get('w:'+word)?.vi,entry.sense);
    assert.ok(entry.scene && entry.icons.length===2 && entry.icons.every(icon=>icon.trim()));
    assert.equal(translationFor({word,vi:'nghĩa của người dùng'}),null);
  }
});

test('All dictionary art exists and personal art follows the meaning as soon as the word is edited', () => {
  for (const word of words) {
    const aid=aidFor(word);
    const dir=aid.kind==='image'?'illustrations':'mnemonics';
    assert.ok(fs.statSync(path.join(__dirname,'../assets',dir,aid.asset)).size>0,word.word);
  }
  const custom = {id:'personal-1',owner:'user',word:'bubble tea',vi:'trà sữa trân châu',topic:'user-topic'};
  assert.equal(aidFor(custom).motif,'🧋');
  assert.deepEqual(eligible(custom,'visual'),['visual']);
  const options=visualWordOptions(custom,[custom,...words],()=>.6);
  assert.ok(options.some(x=>x.id===custom.id) && options.length>=2);
  assert.equal(aidFor({...custom,word:'river bank',vi:'bờ sông'}).motif,'🏞️🌊');
  const alias=aidFor({...custom,word:'kitty',vi:'mèo'});
  assert.equal(alias.asset,aidFor(words.find(w=>w.word==='cat')).asset);
  assert.equal(aidFor({...custom,vi:'tai nghe'}).motif,'🎧');
  const phrase={...custom,vi:'trà sữa ở trạm xe buýt'};
  const composed=automaticCard(phrase,{emoji:'💬'});
  assert.deepEqual([composed.icon,composed.detail],['🧋','🚏🚌']);
  const unknown={...custom,word:'xyz',vi:'xyzq'};
  assert.deepEqual(automaticCard(unknown,{emoji:'🔬',bg:'#EEE'}),{icon:'🔬',detail:'',caption:'xyzq',tint:'#EEE'});
  assert.equal(automaticCard({...unknown,vi:'xzyq mới'},{emoji:'🔬'}).caption,'xzyq mới');
});

test('Vietnamese source speech uses a Vietnamese voice and preserves English playback for the other direction', async () => {
  const played = [], failures = [];
  const voices=[{identifier:'english',language:'en-US'},{identifier:'vietnamese',language:'vi'}];
  const player=createPronouncer({stop:async()=>{},getAvailableVoicesAsync:async()=>voices,speak:(text,options)=>played.push([text,options.language,options.voice])});
  await player.play('Chỗ này còn trống không?','vi-VN',false,kind=>failures.push(kind));
  await player.play('Is this seat free?','en-US',false,kind=>failures.push(kind));
  assert.deepEqual(played,[['Chỗ này còn trống không?','vi-VN','vietnamese'],['Is this seat free?','en-US','english']]);
  voices.pop();
  await player.play('Xin chào','vi-VN',false,kind=>failures.push(kind));
  assert.deepEqual(failures,['missing']);
});
