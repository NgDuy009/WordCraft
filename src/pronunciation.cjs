// Voice IDs are discovered on the actual device, never copied across platforms.
const locale = value => String(value || '').trim().replace(/_/g,'-').toLowerCase();
const targetAccent = value => locale(value)==='vi-vn' ? 'vi-VN' : locale(value)==='en-gb' ? 'en-GB' : 'en-US';
function voiceRank(v){
 const label = `${v.name||''} ${v.identifier||''}`;
 if (/\bpremium\b/i.test(label)) return 3;
 if (/enhanced/i.test(String(v.quality)) || /\benhanced\b/i.test(label)) return 2;
 return 1;
}
function selectVoice(voices,accent){
 const desired=locale(targetAccent(accent));
 return (Array.isArray(voices)?voices:[]).filter(v=>v&&typeof v.identifier==='string'&&v.identifier.trim()&&((desired==='vi-vn'&&locale(v.language)==='vi')||locale(v.language)===desired||locale(v.language).startsWith(desired+'-'))).sort((a,b)=>voiceRank(b)-voiceRank(a)||a.identifier.localeCompare(b.identifier))[0]||null;
}
function speechOptions(voice,accent,slow=false){return {language:targetAccent(accent),voice:voice.identifier,rate:slow ? .7 : .95,pitch:1,volume:1};}
// Serialize native stop/start operations. A newer tap or leaving a screen cancels stale requests.
function createPronouncer(Speech){
 let request=0,chain=Promise.resolve();
 const enqueue=job=>{const next=chain.then(job,job);chain=next.catch(()=>{});return next;};
 const stop=()=>{++request;return enqueue(()=>Speech.stop()).catch(()=>{});};
 const play=(text,accent,slow,onFailure=()=>{},onComplete=()=>{})=>{
  const value=String(text||'').trim();if(!value)return Promise.resolve(false);
  const id=++request;
  return enqueue(async()=>{try{
   await Speech.stop();if(id!==request)return false;
   const voices=await Speech.getAvailableVoicesAsync();if(id!==request)return false;
   const voice=selectVoice(voices,accent);
   if(!voice){onFailure('missing',targetAccent(accent));return false;}
   Speech.speak(value,{...speechOptions(voice,accent,slow),onDone:()=>{if(id===request)onComplete();},onError:()=>{if(id===request)onFailure('playback',targetAccent(accent));}});return true;
  }catch{if(id===request)onFailure('playback',targetAccent(accent));return false;}});
 };
 return {play,stop};
}
module.exports={targetAccent,voiceRank,selectVoice,speechOptions,createPronouncer};
