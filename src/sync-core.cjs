const {schedule}=require('./srs.cjs');
const kinds=['settings','preferences','topic','word','delete_topic','delete_word','favorite','review','detail','baseline','lesson','profile'];
function advance(old,rating,correct,at){const now=Math.max(Number(at)||0,old?.updated_at||0);return {...schedule(old,rating,now),seen:(old?.seen||0)+1,correct:(old?.correct||0)+(correct===true||correct===1?1:0),updated_at:now};}
function ordered(events){return [...events].sort((a,b)=>(a.seq==null)-(b.seq==null)||(a.seq??a.local_order)-(b.seq??b.local_order));}
function batches(events,maxCount=100,maxBytes=220000){const out=[];let batch=[],size=0;for(const e of events){const n=JSON.stringify(e).length*4;if(batch.length&&(batch.length>=maxCount||size+n>maxBytes)){out.push(batch);batch=[];size=0;}batch.push(e);size+=n;}if(batch.length)out.push(batch);return out;}
module.exports={advance,ordered,batches,kinds};
