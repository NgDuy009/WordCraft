const test=require('node:test');
const assert=require('node:assert/strict');
const {content,optionsFor,hintFor,ratingFor,overlap,entries,dialogueFor,arrangeFor}=require('../src/study-content.cjs');
const w=(word,vi,topic='daily',level='A1')=>({id:'w:'+word,word,vi,topic,level});

test('content and hint helpers work',()=>{
  assert.equal(content(w('actor','diễn viên')).emoji,'🎭');
  assert.equal(content(w('desk','bàn học')).hint.includes('học'),true);
  assert.equal(hintFor(w('dinner','bữa tối'),'dialogue',{name:'Đồ ăn'}).text.includes('____')||hintFor(w('dinner','bữa tối'),'dialogue',{name:'Đồ ăn'}).text.includes('bữa'),true);
  assert.ok(Object.keys(entries).length>=20);
});

test('semantic options stay relevant',()=>{
  const dinner=w('dinner','bữa tối');
  const pool=[w('breakfast','bữa sáng'),w('teacher','giáo viên','school'),w('lunch','bữa trưa'),w('water','nước','food')];
  const set=new Set(optionsFor(dinner,pool,'vi').map(x=>x.word));
  assert.ok(set.has('dinner'));
  assert.ok(set.has('breakfast')||set.has('lunch'));
});

test('dialogue and arrange tasks are generated',()=>{
  const t=w('desk','bàn học','school');
  assert.match(dialogueFor(t,[t,w('book','quyển sách','school'),w('water','nước')]).prompt,/_____/);
  const arr=arrangeFor(t);
  assert.ok(arr.answer.length>=3);
  assert.equal(arr.tiles.length,arr.answer.length);
});

test('rating still follows first performance',()=>{
  assert.equal(ratingFor({correct:true}),2);
  assert.equal(ratingFor({correct:true,hinted:true}),1);
  assert.equal(ratingFor({correct:true,wrong:true}),0);
  assert.equal(ratingFor({skipped:true}),0);
  assert.equal(ratingFor({correct:false}),0);
});
