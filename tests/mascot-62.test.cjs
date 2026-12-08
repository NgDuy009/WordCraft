const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {normalizeProfilePatch,mascotEmoji,profileView}=require('../src/profile-core.cjs');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Mascot patches do not implicitly replace avatar or name and reject invalid values',()=>{
 assert.deepEqual(normalizeProfilePatch({mascot:'rabbit'}),{mascot:'rabbit'});assert.throws(()=>normalizeProfilePatch({mascot:'toString'}));assert.throws(()=>normalizeProfilePatch({mascot:{type:'emoji',value:'cat'}}));assert.equal(mascotEmoji('panda'),'🐼');assert.equal(mascotEmoji(null),'🦊');
});
test('Existing accounts and photos retain their avatar and have a safe default mascot',()=>{
 const u={id:'one',name:'Duy'},photo={type:'photo',value:'/9j/AA=='};const a=profileView(u,null,{payload:JSON.stringify({avatar:photo})});assert.deepEqual(a.avatar,photo);assert.deepEqual(a.savedPhoto,photo);assert.equal(a.mascot,'fox');
});
test('Mascot controls on home and profile, independent editor and journey marker wiring',()=>{
 const app=read('App.js'),settings=read('src/AccountSettings.js'),motion=read('src/LearningMotion.js');assert.equal((app.match(/accessibilityLabel="Đổi linh vật học tập"/g)||[]).length,2);assert.match(app,/mascotEmoji\(user.mascot\)/);assert.match(app,/Avatar avatar=\{user.avatar\}/);assert.match(settings,/patch.mascot=normalizeMascot\(mascot\)/);assert.match(settings,/setMascot\(key\);setMascotEdited\(true\)/);assert.match(settings,/setAvatar\(user.savedPhoto\)/);assert.match(motion,/mascot=\{mascot\}/);assert.doesNotMatch(settings,/\/>\}[ \t]+\{!!error&&/);
});
