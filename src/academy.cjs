// WordCraft learning content: curated senses, not inferred from arbitrary words.
const {personalVisualFor}=require('./automatic-visual.cjs');
const visuals=require('../data/visuals.json');
const mnemonics=require('../data/mnemonics.json');
const normalize=v=>String(v??'').normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
function visualFor(w){const key=normalize(w?.word);const v=Object.hasOwn(visuals,key)?visuals[key]:null;return v&&normalize(w.vi)===normalize(v.vi)?v:null;}
function studyVisualFor(word) {
 const direct=visualFor(word);
 if(direct)return direct;
 const key=normalize(word?.word);
 const entry=Object.hasOwn(mnemonics,key)?mnemonics[key]:null;
 if(entry&&normalize(word.vi)===normalize(entry.vi))return entry;
 return word?.owner?personalVisualFor(word):null;
}
// [source sense, near-equivalent, two unrelated alternatives, usage note]
const synonyms={
 happy:['vui','glad','angry','sleepy','Glad thường dùng khi vui vì một việc cụ thể.'],
 sad:['buồn','unhappy','hungry','busy','Unhappy có thể diễn tả sự không hài lòng.'],
 big:['lớn','large','small','empty','Large thường nói về kích thước hoặc số lượng.'],
 small:['nhỏ','little','heavy','wide','Little cũng có thể diễn tả sự nhỏ bé.'],
 fast:['nhanh','quick','slow','quiet','Quick thường nhấn mạnh tốc độ hoặc thời gian ngắn.'],
 hard:['khó','difficult','easy','soft','Ở nghĩa khó làm, không phải nghĩa cứng.'],
 easy:['dễ','simple','expensive','dangerous','Simple nhấn mạnh sự đơn giản.'],
 begin:['bắt đầu','start','stop','forget','Hai động từ thường thay thế được khi bắt đầu việc gì.'],
 buy:['mua','purchase','sell','borrow','Purchase trang trọng hơn buy khi là động từ.'],
 choose:['chọn','select','reject','lose','Select thường dùng trong ngữ cảnh lựa chọn chính thức.'],
 select:['chọn','choose','throw','hide','Choose thường gặp trong giao tiếp hằng ngày.'],
 assist:['giúp đỡ','help','prevent','ignore','Assist trang trọng hơn help.'],
 reply:['câu trả lời','answer','question','request','Ở nghĩa danh từ chỉ lời đáp.'],
 answer:['câu trả lời','reply','problem','message','Reply thường là lời đáp cho câu hỏi hoặc tin nhắn.'],
 mistake:['lỗi','error','success','reward','Error thường gặp trong ngữ cảnh kỹ thuật hoặc chính thức.'],
 error:['lỗi','mistake','solution','benefit','Mistake thường chỉ lỗi do người thực hiện.'],
 sick:['ốm','ill','healthy','awake','Ill thường gặp trong tiếng Anh-Anh.'],
 angry:['tức giận','mad','calm','proud','Mad mang nghĩa tức giận trong tiếng Anh-Mỹ không trang trọng.'],
 tired:['mệt','weary','fresh','excited','Weary nhấn mạnh cảm giác mệt kéo dài.'],
 gift:['quà','present','price','receipt','Present ở đây là danh từ chỉ món quà.'],
 trip:['chuyến đi','journey','meeting','meal','Journey nhấn mạnh quá trình di chuyển.'],
 journey:['chuyến đi','trip','lesson','concert','Trip thường chỉ chuyến đi có mục đích cụ thể.'],
 exam:['kỳ thi','test','holiday','book','Exam thường là bài kiểm tra chính thức.'],
 require:['yêu cầu','need','avoid','reject','Require trang trọng hơn need, khi mang nghĩa cần/yêu cầu.'],
 close:['đóng','shut','open','enter','Ở nghĩa động từ đóng cửa hoặc vật gì đó.'],
 speak:['nói','talk','read','draw','Talk thường nhấn mạnh hội thoại; speak có thể trang trọng hơn.'],
 finish:['kết thúc','end','opening','beginning','Ở nghĩa danh từ chỉ phần kết thúc.'],
 end:['kết thúc','finish','start','middle','Ở nghĩa danh từ chỉ phần kết thúc.'],
 job:['công việc','occupation','vacation','hobby','Occupation là nghề nghiệp; job có thể là một công việc cụ thể.'],
};
function synonymFor(w){const key=normalize(w?.word);const a=Object.hasOwn(synonyms,key)?synonyms[key]:null;if(!a||normalize(w.vi)!==normalize(a[0]))return null;return {answer:a[1],choices:[a[1],a[2],a[3]],note:a[4]};}
const passagePrefixes={
 'I want an apple.':'I am hungry. There is some fruit on the table.',
 'I need some water.':'It is hot today. I am thirsty.',
 'I read a book every day.':'I enjoy stories. Reading is part of my routine.',
 'We have dinner at seven.':'My family eats together in the evening. We usually cook at home.',
 'I work at my desk.':'I have a quiet place in my room. It is where I do my homework.',
 'The student reads a book.':'The classroom is quiet. The lesson has just begun.',
 'My teacher is kind.':'I enjoy English class. We can ask questions when we need help.',
 'My friend helps me.':'Sometimes my homework is difficult. I do not have to do everything alone.',
 'I live with my family.':'Our house is near the town centre. We often eat together.',
 'I exercise in the morning.':'I get up early. I like to start the day with some movement.',
 'I speak English at school.':'I study a new language. I practise with my classmates.',
 'I write notes in class.':'The teacher explains a new topic. I want to remember the important ideas.',
 'I read before bed.':'I turn off my phone at night. I like to relax with a story.',
 'I go to school by bus.':'My school is far from home. I leave the house early.',
 'I have a question.':'The teacher has explained the exercise. One part is still not clear to me.',
 'I feel happy today.':'The sun is shining. I received some good news this morning.',
 'I take the bus to school.':'I do not drive. The bus stop is near my house.',
 'I play football after school.':'I like team sports. My friends meet me at the field.',
 'We need affordable accommodation.':'We are planning a trip. We cannot spend much money on a hotel.',
 'The battery is empty.':'My phone will not turn on. I forgot to charge it last night.',
 'The library is on campus.':'We need some books for our course. We do not have to leave the university.',
 'Learning English is a challenge.':'I practise a little every day. Some words are difficult to remember.',
 'We have a limited budget.':'We want to organise a trip. We must choose carefully what to buy.',
 'Create a backup of your files.':'A computer can fail unexpectedly. Important documents should be protected.',
 'We need more evidence.':'The team has made a claim. The available facts do not yet support it.'
};
Object.assign(passagePrefixes,require('../data/passage-prefixes.json'));
const passageTranslations=require('../data/passage-translations.json');
function sentenceTask(ctx,shuffle){if(!ctx?.tokens?.length)return null;const prefix=passagePrefixes[ctx.sentence]||ctx.question;return {answer:ctx.tokens.slice(),tiles:shuffle(ctx.tokens),sentence:ctx.sentence,passage:`${prefix}\n${ctx.sentence}`,translation:ctx.vi,passageTranslation:passageTranslations[prefix]?`${passageTranslations[prefix]}\n${ctx.vi}`:null};}
function normalizeDictation(text){return normalize(text).replace(/[’‘]/g,"'").replace(/[.,!?;:]+/g,' ').replace(/\s+/g,' ').trim();}
function matchesSentence(picked,answer){return normalize(picked.join(' '))===normalize(answer.join(' '));}
function matchesDictation(text,sentence){return normalizeDictation(text)===normalizeDictation(sentence);}
const grammar=[
 {id:'be',level:'A1',title:'To be · am / is / are',formula:'I + am | He/She/It + is | You/We/They + are',example:'She is a student.',vi:'Cô ấy là học sinh.',tip:'Phủ định: thêm not. Câu hỏi: đưa am/is/are lên trước chủ ngữ.',questions:[['I ___ happy.',['am','is','are'],0,'I đi với am.'],['They ___ friends.',['is','are','am'],1,'They đi với are.'],['___ she a doctor?',['Do','Are','Is'],2,'Đảo is lên đầu câu.']]},
 {id:'present',level:'A1',title:'Hiện tại đơn',formula:'S + V (he/she/it: V-s/es) | do/does + V',example:'He plays football every day.',vi:'Anh ấy chơi bóng đá mỗi ngày.',tip:'Dùng cho thói quen và sự thật. Sau does, động từ về nguyên mẫu.',questions:[['He ___ English every day.',['study','studies','studying'],1,'He + studies.'],['___ you like coffee?',['Do','Does','Are'],0,'You + do.'],['She does not ___ tea.',['drinks','drinking','drink'],2,'Sau does not dùng drink.']]},
 {id:'continuous',level:'A1',title:'Hiện tại tiếp diễn',formula:'S + am/is/are + V-ing',example:'They are reading now.',vi:'Họ đang đọc sách.',tip:'Dùng cho hành động đang diễn ra.',questions:[['She is ___ a book.',['read','reading','reads'],1,'is + reading.'],['We ___ studying now.',['am','is','are'],2,'We + are.']]},
 {id:'article',level:'A1',title:'Mạo từ · a / an / the',formula:'a + âm phụ âm | an + âm nguyên âm | the + danh từ xác định',example:'I have an apple.',vi:'Tôi có một quả táo.',tip:'Dựa vào âm đầu, không chỉ chữ cái.',questions:[['I have ___ umbrella.',['a','an','some'],1,'Umbrella bắt đầu bằng âm nguyên âm.'],['He is ___ teacher.',['an','a','some'],1,'Teacher bắt đầu bằng âm phụ âm.']]},
 {id:'past',level:'A2',title:'Quá khứ đơn',formula:'S + V-ed/V2 | did not + V',example:'We visited the museum yesterday.',vi:'Chúng tôi đã tham quan bảo tàng hôm qua.',tip:'Sau did/did not dùng động từ nguyên mẫu.',questions:[['She ___ home yesterday.',['go','went','goes'],1,'Go có quá khứ là went.'],['Did you ___ the film?',['watched','watch','watching'],1,'Sau did dùng watch.']]},
 {id:'future',level:'A2',title:'Tương lai · will / going to',formula:'S + will + V | S + am/is/are going to + V',example:'I will call you tomorrow.',vi:'Tôi sẽ gọi cho bạn ngày mai.',tip:'Going to thường dùng cho kế hoạch hoặc dự đoán có dấu hiệu hiện tại.',questions:[['I will ___ you later.',['call','called','calling'],0,'Will + động từ nguyên mẫu.'],['They are going ___ study.',['for','to','at'],1,'Going to + V.']]},
 {id:'compare',level:'A2',title:'So sánh hơn và nhất',formula:'adj-er + than | more + adj + than | the + adj-est/most + adj',example:'This bag is bigger than mine.',vi:'Túi này lớn hơn túi của tôi.',tip:'Good → better → best; bad → worse → worst.',questions:[['This test is ___ than that one.',['easy','easier','easiest'],1,'So sánh hơn của easy là easier.'],['She is the ___ student here.',['best','better','good'],0,'The best là so sánh nhất.']]},
 {id:'perfect',level:'B1',title:'Hiện tại hoàn thành',formula:'S + have/has + V3',example:'I have finished my homework.',vi:'Tôi đã hoàn thành bài tập.',tip:'Dùng cho trải nghiệm hoặc kết quả liên hệ với hiện tại.',questions:[['He has ___ his work.',['finish','finished','finishing'],1,'Has + V3.'],['I have lived here ___ 2020.',['for','since','at'],1,'Since + mốc thời gian.']]},
 {id:'conditional',level:'B1',title:'Điều kiện loại 1 và 2',formula:'If + S + V hiện tại, S + will + V | If + S + V quá khứ, S + would + V',example:'If I study, I will pass.',vi:'Nếu tôi học, tôi sẽ vượt qua.',tip:'Loại 1: khả năng thực tế. Loại 2: giả định khó xảy ra.',questions:[['If it rains, we ___ stay home.',['will','would have','did'],0,'Điều kiện loại 1.'],['If I had more time, I ___ travel.',['will','would','am'],1,'Điều kiện loại 2.']]},
 {id:'passive',level:'B1',title:'Câu bị động',formula:'S + be (theo thì) + V3 (+ by ...)',example:'The book was written in 2020.',vi:'Cuốn sách được viết vào năm 2020.',tip:'Chủ ngữ là đối tượng chịu tác động.',questions:[['The car was ___ yesterday.',['repair','repaired','repairing'],1,'Was + V3.'],['English is ___ here.',['spoken','speak','speaking'],0,'Is + spoken.']]},
 {id:'relative',level:'B2',title:'Mệnh đề quan hệ',formula:'N + who/which/that + mệnh đề',example:'The woman who called is my teacher.',vi:'Người phụ nữ đã gọi là giáo viên của tôi.',tip:'Who chỉ người; which chỉ vật. That dùng trong mệnh đề xác định.',questions:[['The man ___ lives here is a doctor.',['which','who','where'],1,'Who chỉ người.'],['This is the book ___ I bought.',['which','who','where'],0,'Which chỉ vật.']]},
 {id:'third',level:'B2',title:'Điều kiện loại 3',formula:'If + had + V3, would have + V3',example:'If I had studied, I would have passed.',vi:'Nếu tôi đã học, tôi đã có thể vượt qua.',tip:'Giả định trái với quá khứ.',questions:[['If she had left earlier, she ___ have arrived on time.',['will','would','does'],1,'Would have + V3.'],['If we had ___, we would have won.',['try','tried','trying'],1,'Had + V3.']]},
 {id:'inversion',level:'C1',title:'Đảo ngữ với trạng từ phủ định',formula:'Never/Rarely + trợ động từ + S + V',example:'Never have I seen such a view.',vi:'Tôi chưa bao giờ thấy cảnh như thế.',tip:'Đảo trợ động từ trước chủ ngữ khi trạng từ phủ định đứng đầu câu.',questions:[['Never ___ I heard such a story.',['have','has','am'],0,'Never + have + I + V3.'],['Rarely ___ she complain.',['do','does','is'],1,'Does + she + complain.']]},
 {id:'cleft',level:'C1',title:'Câu chẻ nhấn mạnh',formula:'It is/was + phần nhấn mạnh + that/who + mệnh đề',example:'It was John who helped me.',vi:'Chính John đã giúp tôi.',tip:'Dùng để nhấn mạnh người, thời gian hoặc sự vật.',questions:[['It was Mary ___ called me.',['which','who','where'],1,'Who chỉ người được nhấn mạnh.']]}
];
const labels={meaning:'Dịch Anh–Việt',reverse:'Dịch Việt–Anh',listen:'Nghe từ',truth:'Đúng/Sai',typing:'Viết từ',dialogue:'Hội thoại',arrange:'Ghép câu',listen_arrange:'Nghe và ghép câu',visual:'Nhận diện ảnh',synonym:'Từ đồng nghĩa',reading:'Đọc hiểu từ theo ngữ cảnh',dictation:'Nghe và chép câu',picture_choice:'Chọn ảnh theo nghĩa',match_pairs:'Ghép cặp Anh–Việt',pattern:'Làm theo mẫu',translate_vi:'Dịch câu Anh–Việt',translate_en:'Dịch câu Việt–Anh'};
function pathStages(words,progress,level,goal=10,now=Date.now(),contextCheck=()=>false){
 const pool=words.filter(w=>level==='all'||w.level===level);const due=pool.filter(w=>progress[w.id]?.due_at<=now).sort((a,b)=>progress[a.id].due_at-progress[b.id].due_at);
 const fresh=pool.filter(w=>!progress[w.id]); const mastered=pool.filter(w=>progress[w.id]?.status==='mastered').length;
 return {total:pool.length,learned:pool.length-fresh.length,mastered,due:due.length,fresh:fresh.length,goal:Math.max(1,Math.min(30,Number(goal)||10)),stages:[{id:'review',title:'Ôn từ đến hạn',count:due.length},{id:'mixed',title:'Học từ & ngữ cảnh',count:fresh.length},{id:'visual',title:'Nhận diện hình ảnh',count:pool.filter(studyVisualFor).length},{id:'listen_arrange',title:'Nghe & ghép câu',count:pool.filter(contextCheck).length},{id:'synonym',title:'Từ gần nghĩa',count:pool.filter(synonymFor).length},{id:'translate_vi',title:'Dịch câu hai chiều',count:pool.filter(contextCheck).length},{id:'reading',title:'Đọc hiểu theo ngữ cảnh',count:pool.filter(contextCheck).length},{id:'dictation',title:'Nghe và chép câu',count:pool.filter(contextCheck).length},{id:'mistakes',title:'Củng cố từ từng sai',count:pool.filter(w=>progress[w.id]?.seen>progress[w.id]?.correct).length}]};
}
module.exports={passagePrefixes,visualFor,studyVisualFor,synonymFor,sentenceTask,matchesSentence,matchesDictation,grammar,labels,pathStages,normalize};
