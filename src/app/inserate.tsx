import { Pressable, ScrollView, Text, View } from "react-native";

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import page from './css';

export default function Inserate() {

  
  return (

    <SafeAreaProvider>
      <View style = {page.statusBar}>
        <Text style = {page.header}>Helping Hands</Text>
      </View>
   <View style={ page.container}>

      <Text style = {page.Seitentitel}>Meine Anzeigen</Text>
      <Text>Verwalten Sie Ihre Gesuche und Angebote</Text>

      <View style={[page.kategorieBar,{flexDirection:'row'}]}>
       <Pressable>
        <Text style={page.kategorieButton}>Aktiv</Text>
      </Pressable>
       <Pressable>
        <Text style={page.kategorieButton}>Pausiert</Text>
      </Pressable>
       <Pressable>
        <Text style={page.kategorieButton}>Erledigt</Text>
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
      <Pressable style={page.buttonHome}><Text >Home</Text></Pressable>
      <Pressable style={page.buttonInserate}><Text >Inserate</Text></Pressable>
      <Pressable style={page.buttonAdd}><Text >ADD</Text></Pressable>
      <Pressable style={page.buttonChat}><Text >Chat</Text></Pressable>
      <Pressable style={page.buttonProfil}><Text >Profil</Text></Pressable>
     </SafeAreaView>
      
      </View>
    </SafeAreaProvider>
  );
}