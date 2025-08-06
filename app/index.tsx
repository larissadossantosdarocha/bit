import { useState } from "react";
import { Text, View, StyleSheet, Button } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0ffff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    margin: 20,
    color: "#990000",
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    margin: 10,
    borderRadius: 5,
    fontSize: 16,
  },
});

export default function BitolaFio() {
  const [corrente, setCorrente] = useState("");
  const [distancia, setDistancia] = useState("");
  const [resultado, setResultado] = useState("");

  function calcularBitola() {
    if (corrente && distancia) {
      // Convertendo as entradas para números
      const correnteValor = parseFloat(corrente);  // Corrente em amperes
      const distanciaValor = parseFloat(distancia);  // Distância em metros

      // Calculando a bitola para 110V
      const bitola110 = (2 * correnteValor * distanciaValor) / 294.64;

      // Calculando a bitola para 220V
      const bitola220 = (2 * correnteValor * distanciaValor) / 510.4;

      setResultado(
        `Bitola recomendada para 110V: ${bitola110.toFixed(2)} mm²\nBitola recomendada para 220V: ${bitola220.toFixed(2)} mm²`
      );
    } else {
      setResultado("Por favor, insira todos os dados corretamente.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simular Bitola de Fio</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite a corrente elétrica (A)"
        keyboardType="numeric"
        value={corrente}
        onChangeText={setCorrente}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite a distância (m)"
        keyboardType="numeric"
        value={distancia}
        onChangeText={setDistancia}
      />

      <Button
        title="Calcular Bitola"
        color={"#990000"}
        onPress={calcularBitola}
      />

      <Text style={styles.text}>{resultado}</Text>
    </View>
  );
}
