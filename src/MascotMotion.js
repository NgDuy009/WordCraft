import React,{useEffect,useRef,useState} from 'react';
import {Animated,AppState,Easing,Image,View,Text} from 'react-native';
import {useReducedMotion} from './LearningMotion';
import {behaviors,poses,nextMove} from './mascot-motion.cjs';
const assets={
 fox:require('../assets/mascots/fox.png'),
 cat:require('../assets/mascots/cat.png'),
 dog:require('../assets/mascots/dog.png'),
 panda:require('../assets/mascots/panda.png'),
 rabbit:require('../assets/mascots/rabbit.png'),
 bear:require('../assets/mascots/bear.png'),
 koala:require('../assets/mascots/koala.png'),
 tiger:require('../assets/mascots/tiger.png'),
 lion:require('../assets/mascots/lion.png'),
 owl:require('../assets/mascots/owl.png'),
 penguin:require('../assets/mascots/penguin.png'),
 frog:require('../assets/mascots/frog.png'),
 otter:require('../assets/mascots/otter.png'),
 deer:require('../assets/mascots/deer.png'),
 whale:require('../assets/mascots/whale.png'),
 butterfly:require('../assets/mascots/butterfly.png'),
};
export default function MascotMotion({animal='fox',size=100,celebrate=false}){
 const key=Object.hasOwn(assets,animal)?animal:'fox',reduced=useReducedMotion();
 const phase=useRef(new Animated.Value(0)).current,[move,setMove]=useState('look'),[active,setActive]=useState(AppState.currentState==='active');
 useEffect(()=>{const sub=AppState.addEventListener('change',s=>setActive(s==='active'));return()=>sub.remove();},[]);
 useEffect(()=>{phase.setValue(0);if(reduced!==false||!active)return;let alive=true,timer,run;
 const play=()=>{if(!alive)return;const m=celebrate?'bounce':nextMove(key);setMove(m);phase.setValue(0);run=Animated.sequence([Animated.timing(phase,{toValue:1,duration:420,easing:Easing.out(Easing.cubic),useNativeDriver:true}),Animated.timing(phase,{toValue:2,duration:560,easing:Easing.inOut(Easing.sin),useNativeDriver:true}),Animated.timing(phase,{toValue:3,duration:620,easing:Easing.out(Easing.cubic),useNativeDriver:true})]);run.start(({finished})=>{if(alive&&finished)timer=setTimeout(play,3500+Math.random()*5500);});};
 timer=setTimeout(play,celebrate?100:1000+Math.random()*2500);return()=>{alive=false;clearTimeout(timer);run?.stop();phase.stopAnimation();phase.setValue(0);};},[key,reduced,active,celebrate,phase]);
 const p=[[0,0,1,1,0],...(poses[move]||poses.look)];const interp=i=>phase.interpolate({inputRange:[0,1,2,3],outputRange:p.map(a=>i<2?a[i]*size/120:a[i])});
 const rotate=phase.interpolate({inputRange:[0,1,2,3],outputRange:p.map(a=>`${a[4]}deg`)});
 const water=key==='whale'||key==='otter';
 return <View accessibilityLabel={behaviors[key].label} style={{width:size,height:size+12,justifyContent:'center',alignItems:'center'}}>
 {water&&<View pointerEvents="none" style={{position:'absolute',bottom:6,width:size*.94,height:size*.23,backgroundColor:'#B7DEF4',borderRadius:size*.2,opacity:.8}}/>}
 <Animated.View style={{transform:[{translateX:interp(0)},{translateY:interp(1)},{scaleX:interp(2)},{scaleY:interp(3)},{rotate}]}}><Image source={assets[key]} resizeMode="contain" style={{width:size,height:size}} accessible={false}/></Animated.View>
 {water&&<View pointerEvents="none" style={{position:'absolute',bottom:3,width:size*.78,height:size*.08,borderRadius:8,backgroundColor:'#75BDEB',opacity:.75}}/>}
 {key==='whale'&&move==='breach'&&<Animated.View pointerEvents="none" style={{position:'absolute',top:0,left:size*.37,opacity:phase.interpolate({inputRange:[0,1,2,3],outputRange:[0,0,1,0]}),transform:[{translateY:phase.interpolate({inputRange:[0,1,2,3],outputRange:[0,-4,-20,5]})}]}}><Text style={{fontSize:size*.24}}>💦</Text></Animated.View>}
 </View>;
}
