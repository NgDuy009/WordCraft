import {useEffect,useRef,useState,useCallback} from 'react';
import {Keyboard,Platform} from 'react-native';
// On Android the window is already resized by the native activity. On iOS the
// containing KeyboardAvoidingView handles inset; never add the inset twice.
export function useKeyboardVisible(){const [visible,setVisible]=useState(false);useEffect(()=>{const a=Keyboard.addListener('keyboardDidShow',()=>setVisible(true));const b=Keyboard.addListener('keyboardDidHide',()=>setVisible(false));return()=>{a.remove();b.remove();};},[]);return visible;}
// React Native ScrollView provides this responder method for focused native inputs.
// Retry once after keyboard/layout settles; cancel on blur, navigation, or unmount.
export function useFocusScroll(scroll){
 const target=useRef(null),timer=useRef(null);
 const cancel=useCallback(()=>{if(timer.current!==null){clearTimeout(timer.current);timer.current=null;}},[]);
 const reveal=useCallback(()=>{cancel();if(target.current==null)return;timer.current=setTimeout(()=>{timer.current=null;const id=target.current;if(id==null)return;try{const view=scroll.current;const responder=view?.getScrollResponder?.()||view;responder?.scrollResponderScrollNativeHandleToKeyboard?.(id,110,true);}catch{}},Platform.OS==='ios'?100:160);},[scroll,cancel]);
 const focus=useCallback(e=>{target.current=e?.nativeEvent?.target??e?.target??null;reveal();},[reveal]);
 const blur=useCallback(()=>{target.current=null;cancel();},[cancel]);
 useEffect(()=>{const a=Keyboard.addListener('keyboardDidShow',reveal);const b=Keyboard.addListener('keyboardDidHide',cancel);return()=>{a.remove();b.remove();blur();};},[reveal,cancel,blur]);
 return {focus,blur,reveal};
}
