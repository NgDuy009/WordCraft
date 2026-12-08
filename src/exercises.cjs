const {studyVisualFor,synonymFor}=require('./academy.cjs');
const {content,overlap,optionsFor,shuffle}=require('./study-content.cjs');
const norm=s=>String(s||'').normalize('NFC').trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
// Authored, bilingual examples. Use only when the dictionary sense agrees.
const cases={
 actor:['diễn viên','Who performs in the play?','The actor performs on stage.','Diễn viên biểu diễn trên sân khấu.'],
 desk:['bàn học','Where do you do homework?','I work at my desk.','Tôi làm việc tại bàn học của mình.'],
 dinner:['bữa tối','What do you eat in the evening?','We have dinner at seven.','Chúng tôi ăn tối lúc bảy giờ.'],
 teacher:['giáo viên','Who teaches the class?','My teacher is kind.','Giáo viên của tôi tốt bụng.'],
 student:['học sinh','Who is learning at school?','The student reads a book.','Học sinh đọc một quyển sách.'],
 book:['sách','What do you read?','I read a book every day.','Tôi đọc một quyển sách mỗi ngày.'],
 apple:['quả táo','What fruit do you want?','I want an apple.','Tôi muốn một quả táo.'],
 water:['nước','What do you want to drink?','I need some water.','Tôi cần một ít nước.'],
 friend:['bạn bè','Who helps you?','My friend helps me.','Bạn của tôi giúp tôi.'],
 family:['gia đình','Who do you live with?','I live with my family.','Tôi sống cùng gia đình.'],
 morning:['buổi sáng','When do you exercise?','I exercise in the morning.','Tôi tập thể dục vào buổi sáng.'],
 listen:['nghe','What should I do now?','Please listen to me.','Hãy nghe tôi nói.'],
 speak:['nói','Can you use English?','I speak English at school.','Tôi nói tiếng Anh ở trường.'],
 write:['viết','How do you record ideas?','I write notes in class.','Tôi viết ghi chú trong lớp.'],
 read:['đọc','What do you do at night?','I read before bed.','Tôi đọc trước khi đi ngủ.'],
 school:['trường học','Where do you go on weekdays?','I go to school by bus.','Tôi đến trường bằng xe buýt.'],
 question:['câu hỏi','Do you need help?','I have a question.','Tôi có một câu hỏi.'],
 happy:['vui','How do you feel?','I feel happy today.','Hôm nay tôi cảm thấy vui.'],
 bus:['xe buýt','How do you go to school?','I take the bus to school.','Tôi đi xe buýt đến trường.'],
 football:['bóng đá','What sport do you play?','I play football after school.','Tôi chơi bóng đá sau giờ học.'],
 badminton:['cầu lông','What sport do you like?','I play badminton on Sundays.','Tôi chơi cầu lông vào các Chủ nhật.'],
 computer:['máy tính','What do you use for work?','I use a computer at work.','Tôi dùng máy tính tại nơi làm việc.'],
 airport:['sân bay','Where are you going?','We are going to the airport.','Chúng tôi đang đến sân bay.'],
 doctor:['bác sĩ','Who can help you when you are ill?','I need to see a doctor.','Tôi cần gặp bác sĩ.'],
 camera:['máy ảnh','How do you take photos?','I use my camera.','Tôi dùng máy ảnh của mình.'],
 dog:['chó','What pet do you have?','I have a dog.','Tôi có một con chó.'],
 cat:['mèo','What pet is sleeping?','My cat is sleeping.','Con mèo của tôi đang ngủ.'],
 train:['tàu hỏa','How will you travel?','We will take the train.','Chúng tôi sẽ đi tàu hỏa.'],
 hotel:['khách sạn','Where will you stay?','We booked a hotel.','Chúng tôi đã đặt khách sạn.'],
 coffee:['cà phê','What would you like to drink?','I would like some coffee.','Tôi muốn một ít cà phê.'],
 money:['tiền','What do you need to buy it?','I need more money.','Tôi cần thêm tiền.'],
 market:['chợ','Where do you buy vegetables?','I buy vegetables at the market.','Tôi mua rau ở chợ.'],
 music:['âm nhạc','What do you enjoy?','I listen to music every day.','Tôi nghe nhạc mỗi ngày.'],
 rain:['mưa','Why are you carrying an umbrella?','The rain is heavy today.','Hôm nay mưa lớn.'],
 improve:['cải thiện','Why do you practise daily?','I want to improve my English.','Tôi muốn cải thiện tiếng Anh của mình.'],
 environment:['môi trường','Why should we recycle?','We must protect the environment.','Chúng ta phải bảo vệ môi trường.'],
 responsibility:['trách nhiệm','What is part of your job?','This task is my responsibility.','Nhiệm vụ này là trách nhiệm của tôi.'],
 sustainable:['bền vững','What kind of development do we need?','We need sustainable development.','Chúng ta cần phát triển bền vững.'],
 efficient:['hiệu quả','How can we save time?','We need a more efficient system.','Chúng ta cần một hệ thống hiệu quả hơn.'],
 app:['ứng dụng','How do you study on your phone?','I use an app to study English.','Tôi dùng một ứng dụng để học tiếng Anh.'],
 attend:['tham dự','Will you join the meeting?','I will attend the meeting.','Tôi sẽ tham dự cuộc họp.'],
 communicate:['giao tiếp','Why are you learning English?','I want to communicate with tourists.','Tôi muốn giao tiếp với khách du lịch.'],
 charity:['tổ chức từ thiện','Where will you donate the money?','We support a local charity.','Chúng tôi hỗ trợ một tổ chức từ thiện địa phương.'],
 athlete:['vận động viên','Who trains every day?','The athlete trains every day.','Vận động viên tập luyện mỗi ngày.'],
 accommodation:['chỗ ở','What do we need for the trip?','We need affordable accommodation.','Chúng ta cần chỗ ở có giá phải chăng.'],
 battery:['pin','Why is the phone off?','The battery is empty.','Pin đã hết điện.'],
 campus:['khuôn viên','Where is the library?','The library is on campus.','Thư viện nằm trong khuôn viên trường.'],
 challenge:['thử thách','Is learning English easy?','Learning English is a challenge.','Học tiếng Anh là một thử thách.'],
 budget:['ngân sách','How much can we spend?','We have a limited budget.','Chúng ta có ngân sách hạn chế.'],
 adjust:['điều chỉnh','Is the screen too bright?','Please adjust the brightness.','Hãy điều chỉnh độ sáng.'],
 certificate:['chứng chỉ','What did you receive?','I received a certificate.','Tôi đã nhận được một chứng chỉ.'],
 ambulance:['xe cứu thương','How did the patient get to hospital?','An ambulance took the patient to hospital.','Một xe cứu thương đưa bệnh nhân đến bệnh viện.'],
 adaptation:['sự thích nghi','What helped the team succeed?','Adaptation to change takes time.','Sự thích nghi với thay đổi cần thời gian.'],
 administrator:['quản trị viên','Who manages the system?','The administrator manages user accounts.','Quản trị viên quản lý các tài khoản người dùng.'],
 archive:['kho lưu trữ','Where are the old documents?','The documents are in the archive.','Các tài liệu nằm trong kho lưu trữ.'],
 audit:['kiểm toán','How do we verify the accounts?','The company ordered an audit.','Công ty yêu cầu thực hiện một cuộc kiểm toán.'],
 backup:['bản sao lưu','How can we protect our files?','Create a backup of your files.','Hãy tạo một bản sao lưu các tệp của bạn.'],
 articulate:['diễn đạt','What skill should a speaker develop?','She can articulate her ideas clearly.','Cô ấy có thể diễn đạt ý tưởng một cách rõ ràng.'],
 evidence:['bằng chứng','What supports your argument?','We need more evidence.','Chúng ta cần thêm bằng chứng.']
};
Object.assign(cases,require('../data/extra-contexts.json'));
function context(w){const key=norm(w.word);const c=Object.hasOwn(cases,key)?cases[key]:null;if(!c||!overlap(c[0],w.vi))return null;const esc=w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const blank=c[2].replace(new RegExp('\\b'+esc+'\\b','i'),'_____');if(blank===c[2])return null;const tokens=c[2].replace(/[.!?]$/,'').split(' ');return {question:c[1],sentence:c[2],vi:c[3],blank,tokens};}
const daily = require('../data/daily-sentences.json');
const isTranslation = kind => kind === 'translate_en' || kind === 'translate_vi';

function translationFor(word) {
  const key = norm(word.word);
  const entry = Object.hasOwn(daily, key) && daily[key];
  if (entry && norm(word.vi) === norm(entry.sense)) return entry;
  const original = context(word);
  return original ? {...original, level: word.level} : null;
}

const anchors=[['apple','quả táo'],['bus','xe buýt'],['doctor','bác sĩ'],['football','bóng đá'],['camera','máy ảnh'],['dog','chó'],['dinner','bữa tối'],['teacher','giáo viên'],['train','tàu hỏa'],['water','nước']];
function truthPair(w,pool,random=Math.random){const allowed=anchors.map(([en,vi])=>pool.find(x=>norm(x.word)===en&&norm(x.vi)===vi)).filter(x=>x&&x.id!==w.id&&x.topic!==w.topic&&!overlap(x.vi,w.vi)&&!norm(w.definition).includes(norm(x.word)));const wrong=allowed[Math.floor(random()*allowed.length)];const isTrue=!wrong||random()<.5;return {meaning:isTrue?w.vi:wrong.vi,isTrue};}
function eligible(w,mode){if(isTranslation(mode))return translationFor(w)?[mode]:['typing'];const c=context(w);if(mode==='login'||mode==='truth')return ['truth'];if(mode==='flash')return ['meaning'];if(mode==='dialogue')return c?['dialogue']:['meaning','typing'];if(['listen_arrange','reading','dictation','translate_vi'].includes(mode))return c?[mode]:['typing'];if(mode==='visual')return studyVisualFor(w)?['visual']:['meaning'];if(mode==='synonym')return synonymFor(w)?['synonym']:['meaning'];return ['meaning','reverse','listen','truth','typing',...(c?['dialogue','arrange','listen_arrange','reading','dictation','translate_vi']:[]),...(studyVisualFor(w)?['visual']:[]),...(synonymFor(w)?['synonym']:[])];}
function chooseKinds(items,mode,random=Math.random){let prev='';const used=new Set();return items.map(w=>{let types=eligible(w,mode);if(['mixed','quiz'].includes(mode)&&context(w)){const extra=types.filter(x=>['dialogue','arrange','listen_arrange','reading','dictation','translate_vi'].includes(x)&&!used.has(x));if(extra.length)types=extra;}const fresh=types.filter(x=>!used.has(x)&&x!==prev);const filtered=types.filter(x=>x!==prev);const candidates=fresh.length?fresh:filtered.length?filtered:types;prev=candidates[Math.floor(random()*candidates.length)];used.add(prev);return prev;});}
// A hint reveals only a prefix, never the full example sentence.
function arrangeHint(tokens){const first=String(tokens[0]||'');const n=tokens.length;if(n>=4)return `Bắt đầu bằng “${first}”. Câu gồm ${n} từ.`;return `Chữ đầu của từ mở đầu: “${Array.from(first)[0]||'–'}”. Câu gồm ${n} từ.`;}
function arrangeTiles(tokens,random=Math.random){const out=shuffle(tokens,random);if(out.join(' ')===tokens.join(' ')){const i=out.findIndex(t=>t!==out[0]);if(i>0)[out[0],out[i]]=[out[i],out[0]];}return out;}
module.exports={isTranslation,translationFor,norm,context,truthPair,eligible,chooseKinds,cases,arrangeHint,arrangeTiles};
