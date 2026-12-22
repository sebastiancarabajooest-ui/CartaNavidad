import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Image } from 'react-native';
import { useAudioPlayer } from 'expo-audio';

export default function App() {
  const player = useAudioPlayer(
    require('./assets/audio/12345.mp3')
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        CARTA NAVIDEÑA PARA JESUS
      </Text>

      <Button
        title="Reproducir musica"
        onPress={() => player.play()}
      />

      {'\n'}

      <Button
        title="Detener musica"
        onPress={() => player.pause()}
      />

      <Text style={styles.texto}>
        Querido Jesus.
      </Text>

      <Text style={styles.texto}>
        En esta navidad quiero pedirte por todos los niños del mundo para que encuentren en ti la esperanza para seguir creyendo cada dia y tener una razon para vivir.
      </Text>

      <Text style={styles.texto}>
        Tambien quiero pedirte por toda mi familia para que les des salud, dinero y amor.
      </Text>

      <Text style={styles.texto}>
        Gracias por todas las bendiciones que me has dado.
      </Text>

      <Text style={styles.firma}>
        Sebastian Carabajo 2E1G1
      </Text>

      <Image source={require('./assets/navidad.webp')}style={styles.imagen}/>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#add8e6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 20,
    textAlign: 'center',
  },

  texto: {
    fontSize: 18,
    color: 'black',
    marginBottom: 15,
    textAlign: 'center',
  },

  firma: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'blue',
    marginTop: 15,
  },
  imagen: {
  width: 200,
  height: 200,
  resizeMode: 'contain',
  marginBottom: 20,
},
});
