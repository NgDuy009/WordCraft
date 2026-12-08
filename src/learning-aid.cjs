// Visual aids are deliberately separated from picture-quiz assets.
const {studyVisualFor}=require('./academy.cjs');
const {translationOptions}=require('./translation.cjs');
function aidFor(word){
 const entry=studyVisualFor(word);
 if(entry)return {...entry,kind:entry.asset?(entry.motif?'mnemonic':'image'):'icon'};
 return {kind:'concept'};
}
function answerGuide({word,kind,ctx,pair,synonym,pairs=[]}){
 let title='Từ vựng đúng',en=word.word,vi=word.vi;
 if(['arrange','listen_arrange','dictation','dialogue','pattern','translate_vi','translate_en'].includes(kind)&&ctx){title='Câu đúng · Correct sentence';en=ctx.sentence;vi=ctx.vi;}
 if(kind==='reading'&&ctx){title='Nghĩa của từ trong đoạn văn';}
 if(kind==='truth'&&pair){title=pair.isTrue?'Đáp án: Đúng (True)':'Đáp án: Sai (False)';}
 if(kind==='synonym'&&synonym){title='Từ gần nghĩa đúng';en=`${word.word} ≈ ${synonym.answer}`;}
 if(kind==='match_pairs'){title='Các cặp đúng · Correct pairs';}
 return {title,en,vi,pairs:kind==='match_pairs'?pairs.map(w=>({id:w.id,en:w.word,vi:w.vi})):[]};
}
module.exports={aidFor,translationOptions,answerGuide};
