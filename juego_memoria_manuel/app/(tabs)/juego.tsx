import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useGames } from "../../src/context/juegoscontext";
import CardItem from "../../src/components/cartaItem";
import { useEffect, useState } from "react";

//añado los emojis porque son bien masizos.
const emojis = ["🐶", "🐱", "🐰", "🐹", "🐶", "🐱", "🐰", "🐹"];

export default function GameScreen() {
  const { addGame } = useGames();
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    setCards(emojis.sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      addGame({ date: new Date().toLocaleString(), moves });
      Alert.alert("¡Ganaste sos un animaaaaal!", `Completaste el juego en ${moves} movimientos, te va a llevar la nasa man`);
    }
  }, [matched]);

  const handleFlip = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Encontrá las parejas pue</Text>
      <View style={styles.grid}>
        {cards.map((emoji, index) => (
          <CardItem
            key={index}
            emoji={emoji}
            flipped={flipped.includes(index) || matched.includes(index)}
            onPress={() => handleFlip(index)}
          />
        ))}
      </View>
      <Text style={styles.moves}> llevas de movimientos: {moves}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginVertical: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  moves: { marginTop: 20, fontSize: 16 },
});
