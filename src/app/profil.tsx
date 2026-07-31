import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

import { useRouter } from 'expo-router';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import page from './css';


export default function profil() {

  const router = useRouter();

  type Anzeige = {
    title: string;
    content: string;
    date: string;

  }

  type Profil = {
    name: string;
    alter: number;
    wohnort: string;
    hobbys: string[];
    fähigkeiten: string[];
  };

  const [profil, setProfil] = useState<Profil>({
    name: "Gertrude Schmidt",
    alter: 67,
    wohnort: "Hamburg",
    hobbys: ["Backen", "Kochen", "Fahrradfahren"],
    fähigkeiten: ["Backen", "Spanisch"]
  });

  const [editMode, setEditMode] = useState(false);

  const handleEdit = () => {
    console.log("Bearbeiten geklickt");
    setEditMode(!editMode);
  };

  {
    editMode ? (
      <TextInput
        style={styles.headerInput}
        value={profil.name}
        onChangeText={(text) =>
          setProfil({ ...profil, name: text })
        }
      />
    ) : (
      <Text style={styles.headerInput}>
        {profil.name}
      </Text>
    )
  };


  return (
    <SafeAreaProvider>
   
    <ScrollView style={{ backgroundColor: "#fff7ed" }}>

 <View style={page.statusBar}>
        <Text style={page.header}>Helping Hands</Text>
      </View>
      
      <Text style={styles.pageHeader}>Mein Profil</Text>

      <View style={styles.mainColumn}>

        <View style={styles.mainBox}>
          <Text style={{ fontSize: 20, flex: 1, fontWeight: "bold", }}>
            Profil-Informationen
          </Text>

          <Pressable style={styles.button} onPress={handleEdit}>
            <Text style={styles.editButton}>
              {editMode ? "Speichern" : "Bearbeiten"}
            </Text>
          </Pressable>
        </View>

        <View style={{ alignItems: "center", marginBottom: 20, }}>
          <Image
            source={{ uri: "https://img.magnific.com/premium-vector/portrait-old-woman-with-eyeglasses-happy-grandmother-avatar-social-networks-vector_1345572-6792.jpg?semt=ais_hybrid&w=740&q=80" }}
            style={styles.picture}
            resizeMode="cover"
          />
        </View>

        {
          !editMode && (
            <Text style={styles.headerInput}>
              {profil.name}
            </Text>
          )
        }



        <View
          style={{
            width: "100%",
            alignItems: "flex-start",
            paddingHorizontal: 10,
            marginBottom: 20,
          }}
        >
        
          <View style={styles.row}>
            <Text style={styles.label}>Name</Text>

            {editMode ? (
              <TextInput
                style={styles.editField}
                value={profil.name}
                onChangeText=
                {
                  (text) =>
                    setProfil({ ...profil, name: text })
                }
              />
            ) : (
              <Text style={styles.value}>{profil.name}</Text>
            )}
          </View>


          <View style={styles.row}>
            <Text style={styles.label}>Alter</Text>

            {editMode ? (
              <TextInput
                style={styles.editField}
                value={profil.alter.toString()}
                onChangeText=
                {
                  (text) =>
                    setProfil({ ...profil, alter: Number(text) })
                }
              />
            ) : (
              <Text style={styles.value}>{profil.alter}</Text>
            )
            }
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Wohnort</Text>

            {editMode ? (
              <TextInput
                style={styles.editField}
                value={profil.wohnort}
                onChangeText=
                {
                  (text) =>
                    setProfil({ ...profil, wohnort: text })
                }
              />
            ) : (
              <Text style={styles.value}>{profil.wohnort}</Text>
            )
            }
          </View>

        

          <View>
            <View style={styles.row}>
              <Text style={styles.label}>Hobbys</Text>

              {editMode ? (
                <TextInput
                  style={styles.editField}
                  value={profil.hobbys.join(", ")}
                  onChangeText={
                    (text) => setProfil({ ...profil, hobbys: text.split(", ").filter((s): s is string => !!s) })
                  }
                />
              ) : (
                <View style={styles.hobbysContainer}>
                  {profil.hobbys.map((hobby) => (
                    <Text key={hobby} style={styles.hobbyTag}> {hobby}</Text>))}
                </View>
              )}
            </View>
          </View>

         

          <View>
            <View style={styles.row}>
              <Text style={styles.label}>Fähigkeiten</Text>

              {editMode ? (
                <TextInput
                  style={styles.editField}
                  value={profil.fähigkeiten.join(", ")}
                  onChangeText={
                    (text) => setProfil({ ...profil, fähigkeiten: text.split(", ").filter((s): s is string => !!s) })
                  }
                />
              ) : (
                <View style={styles.fähigkeitContainer}>
                  {profil.fähigkeiten.map((fähigkeit) => (
                    <Text key={fähigkeit} style={styles.fähigkeitTag}> {fähigkeit}</Text>))}
                </View>
              )}
            </View>
          </View>



        </View>
      </View>
      
<View style={[page.HomeBar]} accessibilityRole={'toolbar'}>
        <SafeAreaView style={{ flexDirection: 'row' }}>
          <Pressable style={page.buttonHome} onPress={() => router.push('/')}><Image source={require('@/assets/images/Icons/home.png')} /><Text >Home</Text></Pressable>
          <Pressable style={page.buttonInserate} onPress={() => router.push('/inserate')}><Image source={require('@/assets/images/Icons/edit.png')} /><Text >Inserate</Text></Pressable>
          <Pressable style={page.buttonAdd}><Image source={require('@/assets/images/Icons/add.png')} /><Text >Add</Text></Pressable>
          <Pressable style={page.buttonChat} onPress={() => router.push('/chat')}><Image source={require('@/assets/images/Icons/chat.png')} /><Text >Chat</Text></Pressable>
          <Pressable style={page.buttonProfil} onPress={() => router.push('/profil')}><Image source={require('@/assets/images/Icons/user.png')} /><Text >Profil</Text></Pressable>
        </SafeAreaView>

      </View>
    </ScrollView>

</SafeAreaProvider>
  );
};




const styles = StyleSheet.create({

  pageHeader: {
    textAlign: "left",
    marginTop: 20,
    marginLeft: 20,
    marginBottom: 30,
    fontSize: 30,
    fontFamily: "arial",
    fontWeight: "bold",
  },

  picture: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  mainColumn: {
    flexDirection: "column",
    alignItems: "center",
    paddingHorizontal: 5,
    borderWidth: 1,
    borderRadius: 12,
    padding: 5,
    margin: 5,
    borderColor: "#e5e5e5",
    marginLeft: 15,
    backgroundColor: "#ffffff",
  },

  editButton: {
    color: "#fff",
    backgroundColor: "#000000",
    padding: 8,
    borderRadius: 5,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },

  leftColumn: {
    flex: 3,
    marginBottom: 20,
  },

  input: {
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
    marginBottom: 15,
    fontFamily: "arial",
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
  },

  mainBox: {
   
    alignItems: "center",
    flexDirection: "row",

    margin: 10,
  },

  headerInput: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },

  button: {
    marginTop: 15,
  },

  item: {
    padding: 10,
    fontSize: 18,
    height: 44,
    marginLeft: 20
  },

  row: {
    marginBottom: 10,
  },

  label: {
    fontWeight: "bold",
    fontSize: 16,
  },

  value: {
    fontSize: 16,
  },

  hobbysContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5,
    gap: 8,
  },

  hobbyTag: {
    backgroundColor: "#ffedd4",
    color: "#d66027",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },

  fähigkeitContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5,
    gap: 8,
  },

  fähigkeitTag: {
    backgroundColor: "#fff3c6",
    color: "#cd7a2f",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },

  editField: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 10,
    fontSize: 16,
  },

  



})