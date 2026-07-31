
import { useRouter } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import page from "./css";

export default function Chat() {
  const router = useRouter();

  // Beispiel-Kontakte (später aus DB ersetzen)
  const contacts = [
    { id: 1, name: "Rainer Müller", lastMessage: "Sie: Die Adresse ist Löwenzahn 33", time: "10:32" },
    { id: 2, name: "Max", lastMessage: "Wurde mein Packet bei dir abgegeben?", time: "Gestern" },
    { id: 3, name: "Anna", lastMessage: "Sry war gerade Einkaufen", time: "Mo" },
    { id: 4, name: "Thomas", lastMessage: "Danke dir!", time: "So" },
  ];

  return (
    <SafeAreaProvider>

      {/* HEADER */}
      <View style={page.statusBar}>
        <Text style={page.header}>Helping Hands</Text>
      </View>

      {/* CONTENT */}
      <View style={page.container}>
        <Text style={page.Seitentitel}>Chats</Text>
        <Text>Deine Kontakte und Nachrichten</Text>

        <ScrollView style={page.scrollViewContainer}>

          {contacts.map((contact) => (
            <Pressable
              key={contact.id}
              style={page.postContainer}
              onPress={() => router.push(`./chat/rainer`)}
            >
              <Text style={page.postContainerHeader}>
                {contact.name}
              </Text>

              <Text style={page.postContainerInfo}>
                {contact.time}
              </Text>

              <Text numberOfLines={1}>
                {contact.lastMessage}
              </Text>
            </Pressable>
          ))}
            <Pressable>

              <Text style={[page.neueAnzeigeButton] }>Neuer Chat</Text>
            </Pressable>
        </ScrollView>
      </View>

  <View style={[page.HomeBar]} accessibilityRole={'toolbar'}>
        <SafeAreaView style={{ flexDirection: 'row' }}>
          <Pressable style={page.buttonHome} onPress={() => router.push('./')}><Image source={require('@/assets/images/Icons/home.png')} /><Text >Home</Text></Pressable>
          <Pressable style={page.buttonInserate} onPress={() => router.push('/inserate')}><Image source={require('@/assets/images/Icons/edit.png')} /><Text >Inserate</Text></Pressable>
          <Pressable style={page.buttonAdd} onPress={() => router.push('/add')}><Image source={require('@/assets/images/Icons/add.png')} /><Text >Add</Text></Pressable>
          <Pressable style={page.buttonChat}><Image source={require('@/assets/images/Icons/chat.png')} /><Text >Chat</Text></Pressable>
          <Pressable style={page.buttonProfil} onPress={() => router.push('/profil')}><Image source={require('@/assets/images/Icons/user.png')} /><Text >Profil</Text></Pressable>
        </SafeAreaView>

      </View>

    </SafeAreaProvider>
  );
}