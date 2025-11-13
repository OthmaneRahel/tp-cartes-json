import React , {useState} from "react";
import { Button, StyleSheet, Text, TextInput, View,FlatList } from "react-native";

export function FirstComponent(){
    const [Personnes,setPersonnes]=useState([])
    const [input,setinput]=useState("")
    return <View style={{justifyContent:"center",alignItems:"center"}}>
       <TextInput
          style={styles.input}
          onChangeText={(e)=>setinput(e)}
          value={input}
        placeholder="Ecrivez votre nom..."
        keyboardType="text"
        />
        <Button title="Ajouter" onPress={()=>setPersonnes([...Personnes,input])}/>
        <FlatList
                data={Personnes}
                renderItem={({ item, index }) => (
                    <View style={styles.item}>
                        <Text>{index + 1}. {item}</Text>
                    </View>
                )}
        />
    </View>
    
}
const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 20,


  },
});
