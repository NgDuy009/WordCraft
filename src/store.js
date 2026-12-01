import {create} from 'zustand';
import * as cloud from './cloud';
import * as api from './sync-db';
const empty={topics:[],words:[],progress:{},favorites:[],history:[],interests:[],preferredLevel:'A1',skills:[],lesson:null};
let timer=null, running=null, generation=0;
const clearTimer=()=>{if(timer){clearTimeout(timer);timer=null;}};
const soon=(get)=>{clearTimer();timer=setTimeout(()=>{timer=null;get().syncNow();},1200);};
const offline=e=>e?.code==='network'||e?.status===0;
export const useStore=create((set,get)=>({...empty,user:null,uid:null,ready:false,error:null,syncState:'idle',pendingCount:0,lastSync:null,
 boot:async()=>{const g=++generation;clearTimer();set({...empty,user:null,uid:null,ready:false,error:null,syncState:'idle',pendingCount:0,lastSync:null});try{const cached=await cloud.cachedSession();if(!cached){set({...empty,user:null,uid:null,ready:true});return;}const u=await api.linkedUser(cached.uid);if(!u){await cloud.clearSession();set({...empty,user:null,uid:null,ready:true});return;}let status='waiting',lastSync=null;try{const result=await api.sync(u.id,cached.uid);status=result.pending?'waiting':'synced';lastSync=Date.now();}catch(e){if(e.status===401||e.code==='session'||(e.status===400&&['refresh_token_not_found','refresh_token_already_used','invalid_grant'].includes(e.code))){await cloud.clearSession();set({...empty,user:null,uid:null,ready:true});return;}status=offline(e)?'offline':'error';}if(g!==generation)return;set({user:await api.user(u.id),uid:cached.uid,...await api.snapshot(u.id),ready:true,error:null,syncState:status,lastSync,pendingCount:await api.pending(u.id)});}catch(e){if(g===generation)set({error:'Không thể mở dữ liệu học tập. Hãy thử lại.',ready:true});}},
 auth:async(mode,name,email,password)=>{const g=++generation;clearTimer();const c=await cloud.authenticate(mode,name,email,password);try{const u=await api.linkAccount(c,password);const result=await api.sync(u.id,c.uid);if(g!==generation)return;set({user:await api.user(u.id),uid:c.uid,...await api.snapshot(u.id),syncState:result.pending?'waiting':'synced',pendingCount:result.pending,lastSync:Date.now()});}catch(e){await cloud.clearSession();throw Error(e.code==='network'?'Không thể tải tiến trình. Kiểm tra mạng rồi đăng nhập lại.':e.message==='Không thể kết nối dịch vụ.'?'Không thể tải tiến trình. Vui lòng thử lại sau.':e.message);}},
 signOut:async()=>{clearTimer();if(running)await running;const id=get().user?.id;if(id){await get().syncNow();if(await api.pending(id))throw Error('Bạn còn dữ liệu chưa đồng bộ. Hãy kết nối mạng và thử lại để không mất tiến trình.');}++generation;clearTimer();await cloud.clearSession();set({...empty,user:null,uid:null,syncState:'idle',pendingCount:0,lastSync:null});},
 refresh:async(catalog=true)=>{const id=get().user?.id;if(!id)return;const [data,u,n]=await Promise.all([api.snapshot(id,catalog?undefined:{topics:get().topics,words:get().words}),api.user(id),api.pending(id)]);if(get().user?.id===id)set({...data,user:u,pendingCount:n});},
 syncNow:()=>{if(running)return running;const id=get().user?.id,uid=get().uid,g=generation;if(!id||!uid)return Promise.resolve(false);set({syncState:'syncing'});running=(async()=>{try{const r=await api.sync(id,uid);if(g!==generation)return false;if(r.changed)await get().refresh();if(g!==generation)return false;set({syncState:r.pending?'waiting':'synced',pendingCount:r.pending,lastSync:Date.now()});if(r.pending)soon(get);return true;}catch(e){if(g!==generation)return false;set({syncState:offline(e)?'offline':e.status===401||e.code==='session'?'reauth':'error',pendingCount:await api.pending(id).catch(()=>get().pendingCount)});return false;}})().finally(()=>{running=null;});return running;},
 // Explicit reauthentication preserves queued changes; the same account must be selected again.
 reauthenticate:async()=>{++generation;clearTimer();if(running)await running;await cloud.clearSession();set({...empty,user:null,uid:null,syncState:'idle',pendingCount:0,lastSync:null});},
 changed:async(catalog=false)=>{const id=get().user?.id;if(!id)return;try{await get().refresh(catalog);}finally{if(get().user?.id===id){set({syncState:'waiting'});soon(get);}}},
 review:async(word,rating,mode,correct=null,details=null,op)=>{const id=get().user?.id;if(!id)throw Error('Vui lòng đăng nhập.');const r=await api.review(id,word,rating,mode,correct,details,op);if(get().user?.id===id)await get().changed().catch(()=>{});return r;},
 updateAnswer:async(id,details)=>{await api.detail(get().user.id,id,details);await get().changed().catch(()=>{});},
 preferences:async(level,ids)=>{await api.preferences(get().user.id,level,ids);await get().changed();},
 toggleFavorite:async word=>{await api.favorite(get().user.id,word,!get().favorites.includes(word));await get().changed();},
 settings:async data=>{await api.settings(get().user.id,data);await get().changed();},
 addTopic:async(name,emoji)=>{const id=await api.createTopic(get().user.id,name,emoji);await get().changed(true);return id;},
 saveWord:async(...args)=>{await api.saveWord(get().user.id,...args);await get().changed(true);},
 removeWord:async id=>{await api.removeWord(get().user.id,id);await get().changed(true);},
 removeTopic:async id=>{await api.removeTopic(get().user.id,id);await get().changed(true);},
 saveLesson:async p=>{const id=get().user?.id;if(!id)throw Error('Vui lòng đăng nhập.');const saved=await api.lesson(id,p);if(get().user?.id===id){set({lesson:saved,syncState:'waiting',pendingCount:await api.pending(id)});soon(get);}}
}));
