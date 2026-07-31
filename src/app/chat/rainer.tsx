import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import page from "../css";

export default function GertrudeChat() {
  return (
    <SafeAreaProvider>

      {/* HEADER */}
      <View style={page.statusBar}>
        <Text style={page.header}>Rainer Müller</Text>
      </View>

      {/* CHAT CONTENT */}
      <View style={page.container}>

        <ScrollView style={page.scrollViewContainer}>

         {/* EMPFANGENE NACHRICHT */}
         <View style={page.incomingMessageWrapper}>
           <View style={page.incomingMessageBubble}>
             <Text>
             Liebe Gertrde, ich kann dir gerne paar Eier vorbeibringen und würde mich über ein Stück Apfelkuchen freuen. LG Reiner
             </Text>
           </View>
         </View>

       {/* GESENDETE NACHRICHT */}
       <View style={page.outgoingMessageWrapper}>
         <View style={page.outgoingMessageBubble}>
           <Text style={page.outgoingMessageText}>
             Lieber Reiner, das freut mich sehr. Gerne Kannst du zum Kaffe und Kuchen Vorbeikommen. LG Gertrude
           </Text>
         </View>
       </View>

        {/* GESENDETE NACHRICHT */}
              <View style={page.outgoingMessageWrapper}>
                <View style={page.outgoingMessageBubble}>
                  <Text style={page.outgoingMessageText}>
                    Die Adresse ist Löwenzahn 33
                  </Text>
                </View>
              </View>

        </ScrollView>
      </View>

      {/* INPUT BAR (nur optisch) */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 10,
          borderTopWidth: 1,
          borderColor: "#ddd",
          backgroundColor: "white",
        }}
      >
        <TextInput
          placeholder="Nachricht schreiben..."
          style={{
            flex: 1,
            backgroundColor: "#f2f2f2",
            padding: 10,
            borderRadius: 20,
          }}
        />

        <Pressable
          style={{
            marginLeft: 10,
            backgroundColor: "#000000",
            padding: 10,
            borderRadius: 20,
          }}
        >
          <Text style={{ color: "white" }}>Senden</Text>
        </Pressable>
      </View>

    </SafeAreaProvider>
  );
}