import { ScrollView, StyleSheet, Text, View } from "react-native";

import Card from "../components/card";
import Header from "../components/header";

export default function HomeScreen() {
  return (
    <View style={global.container}>
      <ScrollView
        showsVerticalScrollIndicator={true}
        contentContainerStyle={global.content}
      >
        <Header />

        <View style={catalogo.container}>
          <Text style={catalogo.Title}>Filmes em cartaz</Text>

          <View style={catalogo.cardContainer}>
            <Card
              titulo="Ilha do medo"
              genero="Terror"
              dispo={true}
              horario="21:30"
              duracao="1h 20min"
              imagem={require("@/assets/imagens/ilha.jpg")}
            />

            <Card
              titulo="Interestelar"
              genero="Ficção científica"
              dispo={true}
              horario="19:30"
              duracao="2h 49min"
              imagem={require("@/assets/imagens/interestekar.jpg")}
            />

            <Card
              titulo="Batman"
              genero="Ação"
              dispo={false}
              horario="Sem sessões"
              duracao="2h 56min"
              imagem={require("@/assets/imagens/batman.jpeg")}
            />

            <Card
              titulo="Avatar"
              genero="Fantasia"
              dispo={true}
              horario="20:00"
              duracao="2h 42min"
              imagem={require("@/assets/imagens/avatar.jpg")}
            />

            <Card
              titulo="Matrix"
              genero="Ficção científica"
              dispo={true}
              horario="22:00"
              duracao="2h 16min"
              imagem={require("@/assets/imagens/matriz.jpg")}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const global = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    marginHorizontal: 10,
    marginTop: 10,
  },

  content: {
    paddingBottom: 20,
  },
});

const catalogo = StyleSheet.create({
  container: {
    marginTop: 10,
    backgroundColor: "#000000af",
    borderRadius: 10,
    alignItems: "center",
    padding: 10,
  },

  Title: {
    color: "#ffffff",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 10,
    marginTop: 10,
    fontWeight: "400",
  },

  cardContainer: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: 10,
    padding: 5,
  },
});
