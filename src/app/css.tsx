import { StyleSheet } from 'react-native';

const page = StyleSheet.create({

    Seitentitel: {
        fontSize: 30,
        color: '#000',
        fontWeight: 'bold'
    },

    header:{
        fontSize: 20,
        color: '#D16002',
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
        textAlign: 'justify',
        textAlignVertical:'center',
        backgroundColor:'#7e71db',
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
        borderColor: '#D16002',
        backgroundColor: '#D16002',
        color: 'white',
        borderWidth:1,
        textAlignVertical: 'center',
        textAlign: 'center'

    },

    kategorieBar:{
        backgroundColor: 'grey',
        borderRadius:8,
        marginTop: 10,
        marginBottom: 10,
        height:42,
        width: 203,
        padding:2, 
    },

    kategorieButton:{
        borderRadius: 16,
        padding: 10,
        backgroundColor: 'white',
        height:'auto',
        width:'auto',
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
        marginLeft:10,
        width: 40,
        borderColor: 'black',
        borderWidth: 1,
        flex: 0.2
        
    },

    buttonInserate: {
        marginTop: 20,
        marginLeft:10,
        flex: 0.2
    },
    
    buttonChat: {
        marginTop: 20,
        marginLeft:10,
        flex: 0.2
    },
    
    buttonProfil: {
        marginTop: 20,
        marginLeft:10,
        flex: 0.2
    },

    buttonAdd:{
        marginTop: 20,
        marginLeft: 10, 
        flex:0.2
    }

});

export default page;