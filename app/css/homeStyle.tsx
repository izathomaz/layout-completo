import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container: {
   
    flexDirection:"column",
    justifyContent: "center",
    backgroundColor: "#9e9b9b",
    alignItems: "center",
    padding: 20,
  },
  imagem: {
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: "contain",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
    textAlign: "center",
  },
  contCard:{
    width:'100%',
    flexDirection:'row',
    backgroundColor: "#9e9b9b",
    paddingHorizontal:20,
    gap:20,
  },
  card:{
    marginTop:20,
    backgroundColor:'#ffff',
    width:'48%',
    height: 200,
    borderRadius: 20,
    boxShadow:"5px 5px 5px 0 rgba(147, 143, 143,0.5"
  },
});

export default styles;