import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useGames } from "../../src/context/juegoscontext";
import HistoryList from "../../src/components/lista";

export default function HomeScreen() {
  const router = useRouter();
  const { history } = useGames();

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Aja, estas listo para este juego de memoria chiki?</Text>
      <Button title="Comenzar a jugar" onPress={() => router.push("/juego")} />
      <Text style={styles.subtitle}>historial de partidas:</Text>
      <HistoryList data={history} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: "center", backgroundColor: "#f5f5f5" },
  title: { fontSize: 24, fontWeight: "bold", marginVertical: 20 },
  subtitle: { fontSize: 18, marginTop: 30, marginBottom: 10 },
});
