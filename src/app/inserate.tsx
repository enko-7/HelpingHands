import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from "react-native";

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import page from './css';

import { useRouter } from 'expo-router';



export default function Inserate() {

  const router = useRouter();
   const [ selected, setSelected] = useState(0);
   const [modalVisible, setModalVisible] = useState(false);
  // const anzeigen = useContext(value)
  
  return (

    <SafeAreaProvider>
      <View style = {page.statusBar}>
        <Text style = {page.header}>Helping Hands</Text>
      </View>
   <View style={ page.container}>

      <Text style = {page.Seitentitel}>Meine Anzeigen</Text>
      <Text>Verwalten Sie Ihre Gesuche und Angebote</Text>

      <View style={[page.kategorieBar,{flexDirection:'row'}]}>
         <Pressable   onPress={() => setSelected(0)}
  style={[page.kategorieButton,{
    backgroundColor: selected === 0 ? "orange" : "transparent",
  }]}>
        <Text
  style={{
    color: selected === 0 ? "white" : "black",
  }}
>Aktiv</Text>
      </Pressable>
          <Pressable   onPress={() => setSelected(1)}
  style={[page.kategorieButton,{
    backgroundColor: selected === 1 ? "orange" : "transparent",
  }]}>
        <Text
  style={{
    color: selected === 1 ? "white" : "black",
  }}
>Pausiert</Text>
      </Pressable>
         <Pressable   onPress={() => setSelected(2)}
  style={[page.kategorieButton,{
    backgroundColor: selected === 2 ? "orange" : "transparent",
  }]}>
        <Text
  style={{
    color: selected === 2 ? "white" : "black",
  }}
>Erledigt</Text>


      </Pressable>

  
      
       </View>
      <ScrollView style={page.scrollViewContainer}>

 
       
        <View style={page.postContainer}>
          <Text style={page.postContainerTags}> Tag</Text>
          <Text style={page.postContainerHeader}>Ein BeispielPost</Text>
          <Text style={page.postContainerInfo}> von Gertrude</Text>
          <Text>Hier steht ein cooler Text, der alle Infos enthält die man braucht.
            so viele Infos, keiner hat bessere Infos als wir, einfach großartig diese infos.
          </Text>
        </View>
        
 <View style={page.postContainer}>
          <Text style={page.postContainerTags}> Tag</Text>
          <Text style={page.postContainerHeader}>Ein BeispielPost</Text>
          <Text style={page.postContainerInfo}> von Gertrude</Text>
          <Text>Hier steht ein cooler Text, der alle Infos enthält die man braucht.
            so viele Infos, keiner hat bessere Infos als wir, einfach großartig diese infos.
          </Text>
        </View>

         <View style={page.postContainer}>
          <Text style={page.postContainerTags}> Tag</Text>
          <Text style={page.postContainerHeader}>Ein BeispielPost</Text>
          <Text style={page.postContainerInfo}> von Gertrude</Text>
          <Text>Hier steht ein cooler Text, der alle Infos enthält die man braucht.
            so viele Infos, keiner hat bessere Infos als wir, einfach großartig diese infos.
          </Text>
        </View>  
      </ScrollView>
    </View>
    
  <View style={[page.HomeBar]} accessibilityRole={'toolbar'}>
        <SafeAreaView style={{ flexDirection: 'row' }}>
          <Pressable style={page.buttonHome} onPress={() => router.push('/')}><Image source={require('@/assets/images/Icons/home.png')} /><Text >Home</Text></Pressable>
          <Pressable style={page.buttonInserate} ><Image source={require('@/assets/images/Icons/edit.png')} /><Text >Inserate</Text></Pressable>
          <Pressable style={page.buttonAdd} onPress={() => router.push('/add')}><Image source={require('@/assets/images/Icons/add.png')} /><Text >Add</Text></Pressable>
          <Pressable style={page.buttonChat} onPress={() => router.push('/chat')}><Image source={require('@/assets/images/Icons/chat.png')} /><Text >Chat</Text></Pressable>
          <Pressable style={page.buttonProfil} onPress={() => router.push('/profil')}><Image source={require('@/assets/images/Icons/user.png')} /><Text >Profil</Text></Pressable>
        </SafeAreaView>

      </View>
    </SafeAreaProvider>
  );
}