import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Audio } from 'expo-av';

export default class App extends React.Component {

  playSound = async () => {
    const { sound } = await Audio.Sound.createAsync(
      { uri: 'http://soundbible.com/mp3/Buzzer-SoundBible.com-188422102.mp3' },
      { shouldPlay: true }
    );
  };

  render() {
    return (
      <View style={styles.container}>
        
        <Text style={styles.title}>Boton de Sonido :)</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={this.playSound}
        >
          <Text style={styles.text}>Presioname</Text>
        </TouchableOpacity>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  title: {
    fontSize: 24,
    marginBottom: 30
  },

  button: {
    backgroundColor: 'red',
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center'
  },

  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  }

});
