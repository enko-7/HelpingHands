import { Checkbox } from 'expo-checkbox';
import { FlatList, Image, Modal, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import page from './css';

import { useRouter } from 'expo-router';
import { useState } from 'react';


export default function Index() {
  const router = useRouter();
  const [selected, setSelected] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);

  const [isChecked, setChecked] = useState(false);

  type Anzeige = {
    kategorie: string;
    title: string;
    beschreibung: string;
  };
  const [anzeigen, setAnzeigen] = useState<Anzeige[]>([]);

  const [_kategorie, setKategorie] = useState('');
  const [_titel, setTitel] = useState('');
  const [_beschreibung, setBeschreibung] = useState('');


  const addAnzeige = () => {
    if (_beschreibung.trim() === '') return;

    setAnzeigen(prevAnzeige => [
      ...prevAnzeige,
      { kategorie: _kategorie, title: _titel, beschreibung: _beschreibung }
    ]);
    setKategorie('');
    setTitel('');
    setBeschreibung('');
  };


  return (

    <SafeAreaProvider>
      <View style={page.statusBar}>
        <Text style={page.header}>Helping Hands</Text>
      </View>
      <View style={page.container}>

        <Text style={page.Seitentitel}>Gesuche & Angebote</Text>
        <Text>Entedecken Sie, wie Sie helfen können oder Hilfe finden!</Text>
        <Pressable onPress={() => setModalVisible(!modalVisible)}>
          <Text style={[page.neueAnzeigeButton]}>+    Neue Anzeige</Text>
        </Pressable>
        <TextInput
          placeholder="Suchen Sie nach Titel, Beschreibung oder Kategorie..."
          style={page.inputBox}
        />

        <View style={[page.kategorieBar, { flexDirection: 'row' }]}>
          <Pressable onPress={() => setSelected(0)}
            style={[page.kategorieButton, {
              backgroundColor: selected === 0 ? "orange" : "transparent",
            }]}>
            <Text
              style={{
                color: selected === 0 ? "white" : "black",
              }}
            >Alle</Text>

          </Pressable>
          <Pressable onPress={() => setSelected(1)}
            style={[page.kategorieButton, {
              backgroundColor: selected === 1 ? "orange" : "transparent",
            }]}>
            <Text
              style={{
                color: selected === 1 ? "white" : "black",
              }}
            >Gesuche</Text>
          </Pressable>
          <Pressable onPress={() => setSelected(2)}
            style={[page.kategorieButton, {
              backgroundColor: selected === 2 ? "orange" : "transparent",
            }]}>
            <Text
              style={{
                color: selected === 2 ? "white" : "black",
              }}
            >Angebote</Text>
          </Pressable>
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
             
              setModalVisible(!modalVisible);
            }}>
            <View style={page.centeredView}>
              <View style={page.modalView}>
                <View style={page.containerModal}>
                  <Text style={page.Seitentitel}> Neue Anzeige Erstellen</Text>

                  <View style={[page.kategorieBar, { flexDirection: 'row' }]}>
                    <Pressable onPress={() => setSelected(0)}
                      style={[page.kategorieButton, {
                        backgroundColor: selected === 0 ? "white" : "transparent",
                      }]}>
                      <Text
                        style={{
                          color: "black",
                        }}
                      >Gesuch</Text>

                    </Pressable>
                    <Pressable onPress={() => setSelected(1)}
                      style={[page.kategorieButton, {
                        backgroundColor: selected === 1 ? "white" : "transparent",
                      }]}>
                      <Text
                        style={{
                          color: "black",
                        }}
                      >Angebot</Text>
                    </Pressable>
                  </View>

                  <Text style={[page.postContainerHeader, { marginTop: 5 }]}> Kategorie</Text>
                  <TextInput placeholder="Kategorie*" style={page.inputBox}
                    value={_kategorie}
                    onChangeText={setKategorie}
                  />
                  <Text style={[page.postContainerHeader, { marginTop: 5 }]}>Titel*</Text>
                  <TextInput placeholder="z.B. Brauche dringend Eier!" style={page.inputBox}
                    value={_titel}
                    onChangeText={setTitel}
                  />
                  <Text style={[page.postContainerHeader, { marginTop: 5 }]}>Beschreibung*</Text>
                  <TextInput
                    multiline
                    numberOfLines={4}
                    maxLength={40}
                    value={_beschreibung}
                    onChangeText={setBeschreibung}
                    placeholder="Beschreiben Sie Ihr Gesuch oder Angebot..." style={[page.inputBox,]}></TextInput>
                  <View style={{ flexDirection: 'row' }}>
                    <Checkbox style={page.checkBox} value={isChecked}
                      onValueChange={setChecked} color={isChecked ? '#eb7b30' : undefined} ></Checkbox>
                    <Text style={{ flexDirection: 'row', marginTop: 10, marginLeft: 5 }}>Zeitlimit hinzufüge(zeitkritische Anzeigen) </Text>


                  </View>

                  <Pressable onPress={() => {addAnzeige() ; setModalVisible(!modalVisible)}} >
                    <Text style={page.neueAnzeigeButton}>Anzeige erstellen</Text>
                  </Pressable>
                  <Pressable onPress={ () => setModalVisible(!modalVisible)}>
                    <Text style = {[page.abbrechenButton]}>
                      Abbrechen
                    </Text>
                  </Pressable>
                </View>

              </View>
            </View>
          </Modal>

        </View>
               <FlatList
          data={anzeigen}
          keyExtractor={(item) => item.title}
          renderItem={({ item }) => (
            <View style={page.postContainer}>
            <Text style= {page.postContainerHeader}>{item.title}</Text>
            <Text style= {page.postContainerTags}>{item.kategorie}</Text>
            <Text>{item.beschreibung}</Text>
            </View>
          )}
        />
        
      </View>


      <View style={[page.HomeBar]} accessibilityRole={'toolbar'}>
        <SafeAreaView style={{ flexDirection: 'row' }}>
          <Pressable style={page.buttonHome}><Image source={require('@/assets/images/Icons/home.png')} /><Text >Home</Text></Pressable>
          <Pressable style={page.buttonInserate} onPress={() => router.push('/inserate')}><Image source={require('@/assets/images/Icons/edit.png')} /><Text >Inserate</Text></Pressable>
          <Pressable style={page.buttonAdd} onPress={()=> setModalVisible(!modalVisible)}><Image source={require('@/assets/images/Icons/add.png')} /><Text >Add</Text></Pressable>
          <Pressable style={page.buttonChat} onPress={() => router.push('/chat')}><Image source={require('@/assets/images/Icons/chat.png')} /><Text >Chat</Text></Pressable>
          <Pressable style={page.buttonProfil} onPress={() => router.push('/profil')}><Image source={require('@/assets/images/Icons/user.png')} /><Text >Profil</Text></Pressable>
        </SafeAreaView>

      </View>
    </SafeAreaProvider>
  );
}