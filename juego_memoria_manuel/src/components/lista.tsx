import { View, Text, FlatList, StyleSheet } from "react-native";

type Game = { date: string; moves: number };
type Props = { data: Game[] };

export default function HistoryList({ data }: Props) {
  if (data.length === 0) return <Text style={styles.empty}>No hay partidas registradas.</Text>;

  return (
    <FlatList
      data={data}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text>tiempo mi loco: {item.date}</Text>
          <Text> llevas de movimientos: {item.moves}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#e0e0e0",
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  empty: { fontStyle: "italic", marginTop: 10 },
});
