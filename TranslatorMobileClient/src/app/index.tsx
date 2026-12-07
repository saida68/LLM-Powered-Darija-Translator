
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Button,
  ActivityIndicator
} from 'react-native';

export default function Index() {

  const [text, setText] = useState('');
  const [translation, setTranslation] = useState('');
  const [loading, setLoading] = useState(false);

  const translate = async () => {

    if (!text.trim()) {
      setTranslation('Please enter some text.');
      return;
    }

    setLoading(true);
    setTranslation('');

    try {

      const response = await fetch(
          'http://192.168.43.202:8082/TranslatorProject-1.0-SNAPSHOT/api/translate',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'text/plain',
              'Authorization': 'Basic ' + btoa('translator:1234')
            },
            body: text
          }
      );

      const result = await response.text();

      if (response.ok) {
        setTranslation(result);
      } else {
        setTranslation('Error: ' + response.status);
      }

    } catch (error) {
      setTranslation('Communication error with the server.');
    }

    setLoading(false);
  };

  return (
      <View style={styles.container}>

        <Text style={styles.title}>Darija Translator</Text>

        <TextInput
            style={styles.input}
            placeholder="Enter your text in English"
            value={text}
            onChangeText={setText}
            multiline
        />

        <Button
            title="Translate"
            onPress={translate}
        />

        {loading && <ActivityIndicator size="large" />}

        <Text style={styles.result}>
          {translation || 'Translation will appear here'}
        </Text>

      </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    height: 120,
    marginBottom: 20,
    textAlignVertical: 'top',
  },

  result: {
    marginTop: 25,
    fontSize: 18,
    textAlign: 'center',
  },

});
