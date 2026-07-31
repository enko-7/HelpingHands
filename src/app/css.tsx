import { StyleSheet } from 'react-native';

const page = StyleSheet.create({

    Seitentitel: {
        fontSize: 30,
        color: '#000',
        fontWeight: 'bold'
    },

    header:{
        fontSize: 20,
        color: '#eb7b30',
        fontWeight: 'bold',
        marginLeft: 10,
        marginTop: 23
    },

    statusBar: {
        flex:0.1,
        padding: 1,
        borderWidth: 1,
        borderColor: 'gray',
        backgroundColor: 'white'
    },

    container: {
        margin: 0,
        
        borderColor: 'black',
        flex: 0.8,
        padding: 24,
        backgroundColor: '#f1e2d5',
        //justifyContent: "center",
        alignItems: "flex-start"
    },
      containerModal: {
        marginTop: 30,
        borderRadius:16,
        borderColor: 'black',
        borderWidth: 1,
        flex: 0.8,
        padding: 10,
        backgroundColor: '#ffffff',
        //justifyContent: "center",
        alignItems: "flex-start"
    },

    scrollViewContainer:{
        borderRadius: 8,
    },    
    postContainer:{
        backgroundColor: 'white',
        borderColor: 'grey',
        borderWidth:1,
        flex:0.8,
        padding: 10,
        width:360,
        borderRadius: 8,
        marginBottom: 10,
        
    },

    
    postContainerTags:{
        color: 'black',
        textAlign: 'center',
        textAlignVertical:'center',
        backgroundColor:'#E4FFCC',
        borderRadius: 8,
        borderWidth:1,  
        width: 40

    },

    postContainerHeader:{
        color: 'black',
        fontWeight: 'bold',
        fontSize: 16,    
    },

    postContainerInfo:{
        color: 'grey',
        fontSize: 12,
    },

    neueAnzeigeButton:{
        height: 40,
        width: 380,
        borderRadius: 8,
        marginTop: 10,
        marginBottom: 10,
        borderColor: '#eb7b30',
        backgroundColor: '#eb7b30',
        color: 'white',
        borderWidth:1,
        textAlignVertical: 'center',
        textAlign: 'center'

    },

        abbrechenButton:{
        height: 40,
        width: 'auto',
        marginLeft: 160,
        borderRadius: 8,
        marginTop: 10,
        marginBottom: 10,
        borderColor: 'grey',
        backgroundColor: 'grey',
        color: 'white',
        borderWidth:1,
        textAlignVertical: 'center',
        textAlign: 'center'

    },

    kategorieBar:{
        backgroundColor: 'rgb(220, 221, 220)',
        borderRadius:16,
        marginTop: 10,
        marginBottom: 10,
        height:42,
        width: 'auto',
        padding:2, 
    },

    kategorieButton:{
        borderRadius: 16,
        padding: 10,
        backgroundColor: 'transparent',
        height:'auto',
        width:'auto',
        color:'black',
        textAlignVertical: 'center',
        textAlign: 'center'
    },

    inputBox: {
        height: 40,
        width: 380,
        borderRadius: 8,
        marginTop: 10,
        borderColor: 'gray',
        backgroundColor: 'lightgray',
        borderWidth:1

    },

    HomeBar: {
        flex:0.1,
        padding:1,
        borderWidth: 1,
        borderColor: 'gray',
        borderBottomRightRadius: 55,
        borderBottomLeftRadius: 55,
        backgroundColor:'white'
    },

    buttonHome: {
        marginTop: 20,
        marginLeft:15,
        width: 40,
       alignItems: 'center',
        flex: 0.2,
        
        
    },

    buttonInserate: {
        marginTop: 20,
        marginLeft:10,
        flex: 0.2,
         alignItems: 'center',
    },
    
    buttonChat: {
        marginTop: 20,
        marginLeft:10,
         alignItems: 'center',
        flex: 0.2
    },
    
    buttonProfil: {
        marginTop: 20,
        marginLeft:10,
         alignItems: 'center',
        flex: 0.2
    },

    buttonAdd:{
        marginTop: 20,
        marginLeft: 10, 
         alignItems: 'center',
        flex:0.2
    },

 incomingMessageWrapper: {
  alignItems: "flex-start",
  marginBottom: 10,
},

incomingMessageBubble: {
  backgroundColor: "#e5e5ea",
  padding: 10,
  borderRadius: 12,
  maxWidth: "80%",
},
outgoingMessageWrapper: {
  alignItems: "flex-end",
  marginBottom: 10,
},

outgoingMessageBubble: {
    backgroundColor: "#ff6a00",
  padding: 10,
  borderRadius: 12,
  maxWidth: "80%",
},

outgoingMessageText: {
  color: "white",
},

checkBox:{
     flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 1,
    marginTop: 10
},

  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
modalView: {
    backgroundColor: 'transparent',
    borderRadius: 20,
    
    
    
  },
 

});

export default page;