import { TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  emoji: string;
  flipped: boolean;
  onPress: () => void;
};

export default function CardItem({ emoji, flipped, onPress }: Props) {
  return (
    <TouchableOpacity style={[styles.card, flipped && styles.flipped]} onPress={onPress}>
      <Text style={styles.text}>{flipped ? emoji : "????"}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 70,
    height: 70,
    margin: 10,
    borderRadius: 10,
    backgroundColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
  },
  flipped: { backgroundColor: "#90ee90" },
  text: { fontSize: 30 },
});
