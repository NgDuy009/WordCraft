import * as Speech from 'expo-speech';
import {Alert,Platform} from 'react-native';
import {createPronouncer,selectVoice,voiceRank,targetAccent} from './pronunciation.cjs';
const engine=createPronouncer(Speech);
export const stopSpeech=engine.stop;
export async function inspectVoice(accent){
 const voice=selectVoice(await Speech.getAvailableVoicesAsync(),accent);
 return voice?{name:voice.name||voice.identifier,enhanced:voiceRank(voice)>1}:null;
}
export function speakEnglish(text,user,slow=false,onComplete){
 return engine.play(text,user?.accent,slow,(kind,accent)=>{
  const region=targetAccent(accent)==='en-GB'?'Anh (UK)':'Mỹ (US)';
  const guide=Platform.OS==='ios'?'Tải giọng tiếng Anh đúng vùng trong Cài đặt → Trợ năng → Nội dung được đọc / Read & Speak; tắt chế độ im lặng.':'Mở Cài đặt → Chuyển văn bản thành giọng nói, cài dữ liệu tiếng Anh đúng vùng và kiểm tra âm lượng.';
  Alert.alert(kind==='missing'?`Chưa có giọng ${region}`:'Chưa phát được âm thanh',guide);
 },onComplete);
}

export function speakVietnamese(text) {
 return engine.play(text,'vi-VN',false,kind=>{
  Alert.alert(kind==='missing'?'Chưa có giọng tiếng Việt':'Chưa phát được câu',
   'Kiểm tra giọng đọc tiếng Việt và âm lượng trong cài đặt của thiết bị.');
 });
}
