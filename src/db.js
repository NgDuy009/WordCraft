import * as SQLite from 'expo-sqlite';
import topics from './topics.cjs';
import words from '../data/words.json';
import visualSenseUpdates from '../data/visual-sense-updates.json';
let dbPromise;
export const dayKey=(n=Date.now())=>{const d=new Date(n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
const q=s=>"'"+String(s??'').replace(/'/g,"''")+"'";
export function database(){if(!dbPromise)dbPromise=initialize().catch(e=>{dbPromise=null;throw e;});return dbPromise;}
async function initialize(){const db=await SQLite.openDatabaseAsync('wordcraft-v1.db');await db.execAsync(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT UNIQUE COLLATE NOCASE NOT NULL,name TEXT NOT NULL,salt TEXT NOT NULL,hash TEXT NOT NULL,goal INTEGER DEFAULT 10,accent TEXT DEFAULT 'en-US',haptics INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS topics(id TEXT PRIMARY KEY,name TEXT NOT NULL,en TEXT NOT NULL,emoji TEXT NOT NULL,art TEXT NOT NULL,bg TEXT NOT NULL,ink TEXT NOT NULL,owner TEXT REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS words(id TEXT PRIMARY KEY,topic TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,word TEXT NOT NULL,vi TEXT NOT NULL,level TEXT NOT NULL,pos TEXT,definition TEXT,owner TEXT REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS progress(user_id TEXT REFERENCES users(id) ON DELETE CASCADE,word_id TEXT REFERENCES words(id) ON DELETE CASCADE,ease REAL NOT NULL,interval_days INTEGER NOT NULL,streak INTEGER NOT NULL,due_at INTEGER NOT NULL,status TEXT NOT NULL,seen INTEGER NOT NULL DEFAULT 0,correct INTEGER NOT NULL DEFAULT 0,updated_at INTEGER NOT NULL,PRIMARY KEY(user_id,word_id));
CREATE TABLE IF NOT EXISTS reviews(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id TEXT REFERENCES users(id) ON DELETE CASCADE,word_id TEXT REFERENCES words(id) ON DELETE CASCADE,rating INTEGER NOT NULL,mode TEXT NOT NULL,correct INTEGER,created_at INTEGER NOT NULL,day TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS favorites(user_id TEXT REFERENCES users(id) ON DELETE CASCADE,word_id TEXT REFERENCES words(id) ON DELETE CASCADE,PRIMARY KEY(user_id,word_id));
CREATE TABLE IF NOT EXISTS user_preferences(user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, level TEXT NOT NULL DEFAULT 'A1');
CREATE TABLE IF NOT EXISTS user_interests(user_id TEXT REFERENCES users(id) ON DELETE CASCADE,topic_id TEXT REFERENCES topics(id) ON DELETE CASCADE,PRIMARY KEY(user_id,topic_id));
CREATE TABLE IF NOT EXISTS answer_details(review_id INTEGER PRIMARY KEY REFERENCES reviews(id) ON DELETE CASCADE,kind TEXT NOT NULL,hinted INTEGER NOT NULL DEFAULT 0,skipped INTEGER NOT NULL DEFAULT 0,wrong_count INTEGER NOT NULL DEFAULT 0,solved INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY,value TEXT);
CREATE INDEX IF NOT EXISTS words_topic_level ON words(topic,level); CREATE INDEX IF NOT EXISTS progress_due ON progress(user_id,due_at); CREATE INDEX IF NOT EXISTS reviews_day ON reviews(user_id,day);`);
const version='v2:'+words.length;const saved=await db.getFirstAsync('SELECT value FROM meta WHERE key=?','seed');if(saved?.value!==version){await db.withExclusiveTransactionAsync(async tx=>{for(const t of topics){await tx.runAsync('INSERT OR IGNORE INTO topics(id,name,en,emoji,art,bg,ink) VALUES(?,?,?,?,?,?,?)',t.id,t.name,t.en,t.emoji,t.art,t.bg,t.ink);}for(let i=0;i<words.length;i+=150){const values=words.slice(i,i+150).map(w=>`(${[w.id,w.topic,w.word,w.vi,w.level,w.pos,w.definition].map(q).join(',')})`).join(',');await tx.execAsync('INSERT OR IGNORE INTO words(id,topic,word,vi,level,pos,definition) VALUES '+values+';');}await tx.runAsync('INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)','seed',version);});}const senseVersion='9.0.1';const senseSeed=await db.getFirstAsync('SELECT value FROM meta WHERE key=?','sense_seed');if(senseSeed?.value!==senseVersion){await db.withExclusiveTransactionAsync(async tx=>{const ids=["w:brush", "w:wash", "w:smile", "w:cry", "w:laugh", "w:walk", "w:swim", "w:dance", "w:sleep", "w:work", "w:study", "w:start", "w:finish", "w:afraid", "w:consume"];for(const w of words.filter(w=>ids.includes(w.id))){await tx.runAsync('UPDATE words SET pos=?,definition=? WHERE id=? AND owner IS NULL',w.pos,w.definition,w.id);}await tx.runAsync('INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)','sense_seed',senseVersion);});}
 const visualSeed='1';
 const visualState=await db.getFirstAsync('SELECT value FROM meta WHERE key=?','visual_senses');
 if(visualState?.value!==visualSeed){
  await db.withExclusiveTransactionAsync(async tx=>{
   for(const w of words.filter(w=>Object.hasOwn(visualSenseUpdates,w.id))){
    await tx.runAsync('UPDATE words SET vi=?,pos=?,definition=? WHERE id=? AND owner IS NULL',w.vi,w.pos,w.definition,w.id);
   }
   await tx.runAsync('INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)','visual_senses',visualSeed);
  });
 }
 return db;
}
export async function snapshot(id,catalog){const db=await database();const list=catalog?.topics||await db.getAllAsync('SELECT * FROM topics WHERE owner IS NULL OR owner=? ORDER BY rowid',id);const vocab=catalog?.words||await db.getAllAsync('SELECT * FROM words WHERE owner IS NULL OR owner=? ORDER BY level,word',id);const progress=await db.getAllAsync('SELECT * FROM progress WHERE user_id=?',id);const favorites=await db.getAllAsync('SELECT word_id FROM favorites WHERE user_id=?',id);const history=await db.getAllAsync('SELECT day,COUNT(*) AS attempts,COUNT(DISTINCT word_id) AS unique_words,SUM(CASE WHEN correct=1 THEN 1 ELSE 0 END) AS correct,SUM(CASE WHEN correct IS NOT NULL THEN 1 ELSE 0 END) AS quizzes FROM reviews WHERE user_id=? GROUP BY day ORDER BY day DESC',id);const pref=await db.getFirstAsync('SELECT level FROM user_preferences WHERE user_id=?',id);const interests=await db.getAllAsync('SELECT topic_id FROM user_interests WHERE user_id=?',id);const skills=await db.getAllAsync('SELECT d.kind,COUNT(*) AS attempts,SUM(CASE WHEN r.correct=1 THEN 1 ELSE 0 END) AS correct FROM answer_details d JOIN reviews r ON r.id=d.review_id WHERE r.user_id=? GROUP BY d.kind',id);return {preferredLevel:pref?.level||'A1',interests:interests.map(x=>x.topic_id),skills,topics:list,words:vocab,progress:Object.fromEntries(progress.map(x=>[x.word_id,x])),favorites:favorites.map(x=>x.word_id),history};}
