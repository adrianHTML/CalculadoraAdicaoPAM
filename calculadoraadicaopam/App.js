import React, { useState } from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  ImageBackground,
  Image,
  TouchableOpacity 
} from "react-native";

export default function App() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const somar = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResultado("Números ineficazes...");
      return;
    }

    setResultado(n1 + n2);
  };

  return (
    <ImageBackground 
      source={require("./assets/calculator.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>

      <Image
    source={require("./assets/plus.jpg")}
    style={styles.icone}
  />

        <Text style={styles.titulo}>Calculadora de Adição</Text>

        <TextInput
          style={styles.input}
          placeholder="(Primeiro número)"
          keyboardType="numeric"
          value={num1}
          onChangeText={setNum1}
        />

        <TextInput
          style={styles.input}
          placeholder="(Segundo número)"
          keyboardType="numeric"
          value={num2}
          onChangeText={setNum2}
        />

        <TouchableOpacity style={styles.botao} onPress={somar}>
          <Text style={styles.textBotao}>
            Adcionar
          </Text>
        </TouchableOpacity>

        {resultado !== null && (
          <Text style={styles.resultado}>Resultado: {resultado}</Text>
        )}

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  background: {
    flex: 1,
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  icone: {
  width: 60,
  height: 60,
  marginBottom: 10,
},

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#ffffff",
  },

  input: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#cccccc",
    backgroundColor: "#000000",
    color: "#ffffff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    textAlign: "center",
  },

  botao: {
    borderWidth: 5,
    borderColor: "#000000",
    width: "40%",
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
  },

  textBotao: {
    color: "#000000",
    fontWeight: "bold",
  },

  resultado: {
  fontSize: 20,
  fontStyle: "italic",
  marginTop: 15,
  color: "#ffffff",
},

});