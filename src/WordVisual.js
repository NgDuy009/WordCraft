import React,{useState} from 'react';
import {Image,View,Text,StyleSheet} from 'react-native';
import {aidFor} from './learning-aid.cjs';
import {automaticCard} from './automatic-visual.cjs';
import {visualAssets} from './visual-assets';
import {mnemonicAssets} from './mnemonic-assets';
import {useStore} from './store';

export default function WordVisual({word,size=96,label=false,study=false,prompt=false,concealMeaning=false}){
 const item=aidFor(word);
 const topic=useStore(state=>state.topics.find(x=>x.id===word.topic));
 const [failedSource,setFailedSource]=useState(null);
 const source=item.kind==='image'?visualAssets[item.word]:
  item.kind==='mnemonic'?mnemonicAssets[item.word]?.():null;
 const displayImage=source!=null && source!==failedSource;
 const card=displayImage?null:automaticCard(word,topic,item);
 const showCaption=card&&item.kind==='concept'&&!concealMeaning&&!prompt&&!study;
 return <View style={styles.wrap}>
  {displayImage?<Image source={source} style={{width:size,height:size}} resizeMode="contain"
    onError={()=>setFailedSource(source)} accessible={prompt} accessibilityLabel={prompt?word.vi:undefined} accessibilityIgnoresInvertColors/>:
   <View accessible={prompt} accessibilityLabel={prompt?word.vi:undefined}
    style={[styles.personal,{width:size,height:size,borderRadius:size*.22,backgroundColor:card.tint}]}>
    <Text accessible={false} adjustsFontSizeToFit numberOfLines={1} style={{fontSize:size*(card.detail ? .32 : .49),maxWidth:'96%'}}>{card.icon}{card.detail}</Text>
    {showCaption&&<Text numberOfLines={2} adjustsFontSizeToFit style={[styles.caption,{fontSize:Math.max(9,size*.16)}]}>{card.caption}</Text>}
   </View>}
  {(label||study)&&<Text style={styles.word}>{word.word}</Text>}
  {study&&<Text style={styles.meaning}>{word.vi}</Text>}
  {study&&item.note&&<Text style={styles.note}>{item.note}</Text>}
 </View>;
}
const styles=StyleSheet.create({
 wrap:{alignItems:'center',gap:3,maxWidth:'100%'},
 personal:{alignItems:'center',justifyContent:'center',padding:2},
 caption:{fontWeight:'700',color:'#493D5C',textAlign:'center'},
 word:{fontSize:13,fontWeight:'800',color:'#483665',textAlign:'center'},
 meaning:{fontSize:13,color:'#51426C',textAlign:'center'},
 note:{fontSize:13,lineHeight:19,color:'#564C68',textAlign:'center',maxWidth:360}
});
