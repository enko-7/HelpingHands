import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import page from './css';

import { useRouter } from 'expo-router';


export default function Index() {
  const router = useRouter();
  
  return (

    <SafeAreaProvider>
      <View style = {page.statusBar}>
        <Text style = {page.header}>Helping Hands</Text>
      </View>
   <View style={ page.container}>

      <Text style = {page.Seitentitel}>Gesuche & Angebote</Text>
      <Text>Entedecken Sie, wie Sie helfen können oder Hilfe finden!</Text>
      <Pressable> 
        <Text style={[page.neueAnzeigeButton] }>+    Neue Anzeige</Text>
      </Pressable>
      <TextInput
        placeholder="Suchen Sie nach Titel, Beschreibung oder Kategorie..."
        style={page.inputBox}
      />

      <View style={[page.kategorieBar,{flexDirection:'row'}]}>
       <Pressable>
        <Text style={page.kategorieButton}>Alle</Text>
      </Pressable>
       <Pressable>
        <Text style={page.kategorieButton}>Gesuche</Text>
      </Pressable>
       <Pressable>
        <Text style={page.kategorieButton}>Angebote</Text>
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
    
    <View style = {[page.HomeBar]} accessibilityRole={'toolbar'}>
      <SafeAreaView style = {{flexDirection: 'row'}}>
      <Pressable style={page.buttonHome} onPress={() => router.push('/')}><Text >Home</Text></Pressable>
      <Pressable style={page.buttonInserate} onPress={() => router.push('/inserate')}><Text >Inserate</Text></Pressable>
      <Pressable style={page.buttonAdd}><Text >ADD</Text></Pressable>
      <Pressable style={page.buttonChat}><Text >Chat</Text></Pressable>
      <Pressable style={page.buttonProfil}><Text >Profil</Text></Pressable>
     </SafeAreaView>
      
      </View>
    </SafeAreaProvider>
  );
}