import { StyleSheet, Text, View } from "react-native";

export default function Header() {
  return (
    <View style={header.container}>
      <Text style={header.Title}>CinePipoca</Text>

      <Text style={header.Subtitle}>O melhor cinema da região e do mundo!</Text>
    </View>
  );
}

const header = StyleSheet.create({
  container: {
    backgroundColor: "#a80000",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
  },

  Title: {
    color: "#ffffff",
    fontSize: 35,
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 10,
  },

  Subtitle: {
    color: "#ffffff",
    fontSize: 20,
    textAlign: "center",
    fontStyle: "italic",
  },
});
