import React,{useEffect,useMemo,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Easing,StyleSheet,Text,View,Pressable} from 'react-native';
import {useStore} from './store';
import {mascotEmoji} from './profile-core.cjs';
import {clampPercent,levelProgress} from './learning-metrics.cjs';
const P={purple:'#6651D8',ink:'#25233D',muted:'#69657C',lavender:'#EAE3FF',green:'#21845B',gold:'#D59A42'};
export function useReducedMotion(){
 const [reduced,setReduced]=useState(null);
 useEffect(()=>{let alive=true;AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(alive)setReduced(v);}).catch(()=>{if(alive)setReduced(true);});const s=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduced);return()=>{alive=false;s.remove();};},[]);
 return reduced;
}
export function MotionBar({value,color=P.purple,track='#E5E0F3',height=10,marker=false}){
 const reduced=useReducedMotion(),target=clampPercent(value),a=useRef(new Animated.Value(0)).current;
 useEffect(()=>{if(reduced===null)return;if(reduced){a.setValue(target);return;}const run=Animated.timing(a,{toValue:target,duration:520,easing:Easing.out(Easing.cubic),useNativeDriver:false});run.start();return()=>run.stop();},[target,reduced,a]);
 const width=a.interpolate({inputRange:[0,100],outputRange:['0%','100%'],extrapolate:'clamp'});
 return <View accessibilityRole="progressbar" accessibilityValue={{min:0,max:100,now:Math.round(target)}} style={{height,borderRadius:height,backgroundColor:track,overflow:'hidden'}}><Animated.View style={{width,height,backgroundColor:color,borderRadius:height,overflow:'hidden'}}>{marker&&<View style={{position:'absolute',right:0,top:2,bottom:2,width:20,borderRadius:height,backgroundColor:'#FFFFFF55'}}/>}</Animated.View></View>;
}
function JourneyTrail({value,complete,active,mascot}){
 const reduced=useReducedMotion(),a=useRef(new Animated.Value(0)).current,[width,setWidth]=useState(0),target=clampPercent(value);
 useEffect(()=>{if(reduced===null)return;if(reduced){a.setValue(target);return;}const run=Animated.timing(a,{toValue:target,duration:800,easing:Easing.out(Easing.cubic),useNativeDriver:false});run.start();return()=>run.stop();},[target,reduced,a]);
 return <View onLayout={e=>setWidth(e.nativeEvent.layout.width)} accessibilityRole="progressbar" accessibilityValue={{min:0,max:100,now:Math.round(target)}} style={{height:active?24:10,justifyContent:'center'}}><View style={{height:8,borderRadius:8,overflow:'hidden',backgroundColor:'#E5E0F3'}}><Animated.View style={{height:8,borderRadius:8,width:a.interpolate({inputRange:[0,100],outputRange:['0%','100%'],extrapolate:'clamp'}),backgroundColor:complete?'#52AF87':P.purple}}/></View>{active&&width>24&&<Animated.View pointerEvents="none" style={{position:'absolute',left:a.interpolate({inputRange:[0,100],outputRange:[0,width-24],extrapolate:'clamp'}),top:0,width:24,height:24,alignItems:'center',justifyContent:'center',backgroundColor:'#FFFFFF',borderRadius:12,borderColor:'#BAA9F5',borderWidth:1}}><Text style={{fontSize:14}}>{mascot}</Text></Animated.View>}</View>;
}
export function CountUp({value,suffix='',style}){
 const reduced=useReducedMotion(),a=useRef(new Animated.Value(0)).current,[shown,setShown]=useState(0);
 useEffect(()=>{const id=a.addListener(({value:v})=>setShown(Math.round(v)));if(reduced===null){a.removeListener(id);return;}if(reduced){a.setValue(value);setShown(value);}else{a.setValue(0);const run=Animated.timing(a,{toValue:value,duration:850,easing:Easing.out(Easing.cubic),useNativeDriver:false});run.start();return()=>{run.stop();a.removeListener(id);};}return()=>a.removeListener(id);},[value,reduced,a]);
 return <Text accessibilityLabel={`${value}${suffix}`} style={style}>{shown}{suffix}</Text>;
}
export function Celebration({active=false,large=false,reduced=false}){
 const a=useRef(new Animated.Value(0)).current;
 useEffect(()=>{a.setValue(0);if(!active||reduced!==false)return;const run=Animated.timing(a,{toValue:1,duration:large?1500:900,easing:Easing.out(Easing.cubic),useNativeDriver:true});run.start();return()=>run.stop();},[active,large,reduced,a]);
 if(!active||reduced!==false)return null;
 return <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[StyleSheet.absoluteFill,{overflow:'hidden',borderRadius:24}]}>{Array.from({length:large?24:14},(_,i)=>{const angle=i*2.39996,dist=(large?150:95)+(i%4)*15;return <Animated.View key={i} style={{position:'absolute',left:'50%',top:'45%',width:i%3===0?10:6,height:i%3===0?10:15,borderRadius:i%3===0?8:2,backgroundColor:['#BBA7FF','#F8C968','#53C39C','#F49ABB','#82B8ED'][i%5],opacity:a.interpolate({inputRange:[0,.15,.7,1],outputRange:[0,1,.9,0]}),transform:[{translateX:a.interpolate({inputRange:[0,1],outputRange:[0,Math.cos(angle)*dist]})},{translateY:a.interpolate({inputRange:[0,1],outputRange:[0,Math.sin(angle)*dist+22]})},{rotate:a.interpolate({inputRange:[0,1],outputRange:['0deg',`${180+i*23}deg`]})}]}}/>;})}</View>;
}
export function FeedbackMotion({state,children,style}){
 const reduced=useReducedMotion(),a=useRef(new Animated.Value(1)).current;
 useEffect(()=>{if(reduced!==false||!state){a.setValue(1);return;}a.setValue(.93);const run=Animated.spring(a,{toValue:1,friction:6,tension:75,useNativeDriver:true});run.start();return()=>run.stop();},[state,reduced,a]);
 return <Animated.View accessibilityLiveRegion="polite" style={[style,{transform:[{scale:a}]}]}>{children}</Animated.View>;
}
const labels={A1:'Vườn khởi đầu',A2:'Thung lũng từ vựng',B1:'Rừng khám phá',B2:'Đỉnh tự tin',C1:'Vùng tri thức',C2:'Chân trời mới'};
const scenery=['🌱','🌷','🌳','⛰️','✨','🌙'];
export function JourneyMap({words,progress,levels,preferredLevel,onLevel}){
 const mascot=useStore(s=>mascotEmoji(s.user?.mascot));
 const stats=useMemo(()=>levelProgress(words,progress,levels),[words,progress,levels]);
 const current=stats.find(v=>v.level===preferredLevel&&v.total)||stats.find(v=>v.total&&!v.complete)||stats.find(v=>v.total);
 const available=stats.filter(v=>v.total>0),done=available.filter(v=>v.complete).length;
 return <View style={j.card}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8}}><View style={{flex:1}}><Text style={j.kicker}>WORD JOURNEY</Text><Text style={j.title}>Hành trình khám phá</Text></View><Text style={{fontSize:28}}>{mascot}</Text></View><Text style={j.muted}>{done}/{available.length} vùng đã học hết từ • Mỗi từ là một bước tiến.</Text><View style={j.path}>{stats.map((v,i)=>{const active=current?.level===v.level&&!v.complete;return <View key={v.level} style={[j.row,{marginLeft:i%2?18:0,marginRight:i%2?0:18}]}><View style={j.rail}>{i<stats.length-1&&<View style={[j.line,{backgroundColor:v.complete?'#73C5A1':'#D8CFF6'}]}/>}<View style={[j.node,v.complete&&{backgroundColor:'#D9F4E5',borderColor:'#8AD1AD'},active&&{backgroundColor:'#FFF1CF',borderColor:'#E9BB67'}]}><Text style={{fontSize:23}}>{v.complete?'✓':active?mascot:scenery[i]}</Text></View></View><Pressable accessibilityRole="button" onPress={()=>onLevel?.(v.level)} style={[j.tile,active&&{borderColor:'#A994F4',backgroundColor:'#FFFFFF'},v.complete&&{borderColor:'#BCE7CF'}]}><View style={{flexDirection:'row',justifyContent:'space-between',gap:6,alignItems:'center'}}><Text style={j.level}>{v.level} · {labels[v.level]}</Text><Text style={{fontWeight:'800',fontSize:12,color:v.complete?P.green:P.purple}}>{v.total?`${Math.round(v.percent)}%`:'—'}</Text></View>{v.total?<><JourneyTrail value={v.percent} complete={v.complete} active={active} mascot={mascot}/><Text style={j.muted}>{v.learned}/{v.total} đã học · {v.mastered} đã thuộc{active?' · Đang khám phá':''}</Text></>:<Text style={j.muted}>Chưa có từ mặc định ở cấp độ này</Text>}</Pressable></View>;})}</View><Text style={j.muted}>Tiến độ dựa trên số từ đã học, không phải chứng chỉ trình độ CEFR.</Text></View>;
}
const j=StyleSheet.create({card:{backgroundColor:'#F0EBFF',borderRadius:24,padding:16,gap:12,borderWidth:1,borderColor:'#DED5F8'},title:{fontSize:19,fontWeight:'900',color:P.ink},kicker:{color:P.purple,letterSpacing:1.5,fontSize:10,fontWeight:'900'},muted:{fontSize:12,lineHeight:18,color:P.muted},path:{gap:8},row:{flexDirection:'row',alignItems:'stretch',gap:9},rail:{width:44,alignItems:'center'},line:{position:'absolute',width:4,top:32,bottom:-12,borderRadius:4},node:{marginTop:10,width:42,height:42,borderRadius:22,alignItems:'center',justifyContent:'center',backgroundColor:'#E6DEFF',borderWidth:2,borderColor:'#C9B8F7'},tile:{flex:1,padding:12,gap:7,borderRadius:17,backgroundColor:'#FAF8FF',borderWidth:1,borderColor:'#E5DDF7'},level:{fontSize:13,fontWeight:'800',color:P.ink,flex:1}});
