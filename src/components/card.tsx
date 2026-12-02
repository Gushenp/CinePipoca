import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from "react-native";

type ServicoProps = {
  titulo: string;
  imagem: ImageSourcePropType;
  genero: string;
  duracao: string;
  dispo: boolean;
  horario: string;
};

export default function CardService({
  titulo,
  imagem,
  genero,
  duracao,
  dispo,
  horario,
}: ServicoProps) {
  return (
    <View style={cardContainer.container}>
      <Text style={cardContainer.title}> {titulo} </Text>

      <Image source={imagem} style={cardContainer.image} />

      <View style={legenda.container}>
        <View style={legenda.info}>
          <Text>{genero}</Text>
          <Text>{duracao}</Text>
          <Text
            style={[
              legenda.status,
              { backgroundColor: dispo ? "#22C55E" : "#EF4444" },
            ]}
          >
            {dispo ? "Disponível" : "Indisponível"}
          </Text>
        </View>

        <View style={legenda.time}>
          <Text>{horario}</Text>
        </View>
      </View>
    </View>
  );
}

const cardContainer = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#e9e9e9",
    borderRadius: 10,
    padding: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
  },
});

const legenda = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginTop: 10,
  },

  info: {
    gap: 5,
  },

  time: {
    alignItems: "center",
  },

  status: {
    color: "#FFFFFF",
    padding: 5,
    borderRadius: 5,
    fontWeight: "bold",
    overflow: "hidden",
  },
});
