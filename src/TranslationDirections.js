import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

export default function TranslationDirections({value, onChange}) {
  return <View style={styles.row}>
    {[['translate_en','Việt → Anh'], ['translate_vi','Anh → Việt']].map(([id, label]) => {
      const selected = value === id;
      return <Pressable key={id} accessibilityRole="radio" accessibilityState={{checked:selected}}
        onPress={() => onChange(id)} style={[styles.option, selected && styles.selected]}>
        <Text style={[styles.text, selected && styles.active]}>{label}</Text>
      </Pressable>;
    })}
  </View>;
}
const styles = StyleSheet.create({
  row:{flexDirection:'row', flexWrap:'wrap', gap:8},
  option:{flexGrow:1, minHeight:46, paddingHorizontal:10, justifyContent:'center', alignItems:'center',
    borderWidth:1, borderColor:'#D3CBEA', borderRadius:13, backgroundColor:'#FFF'},
  selected:{backgroundColor:'#6651D8', borderColor:'#6651D8'},
  text:{color:'#483A75', fontWeight:'700', fontSize:15}, active:{color:'#FFF'},
});
