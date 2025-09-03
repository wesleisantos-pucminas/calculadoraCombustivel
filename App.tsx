/**
 * Calculadora de Combustível
 * Calcula o percentual entre etanol e gasolina para recomendar o melhor combustível
 *
 * @format
 */

import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Alert,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import {
  Provider as PaperProvider,
  Appbar,
  Card,
  TextInput,
  Button,
  Text,
  Paragraph,
  DefaultTheme,
} from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2196F3',
    accent: '#FF5722',
  },
};

function App() {
  return (
    <PaperProvider theme={theme}>
      <StatusBar barStyle="light-content" backgroundColor="#1976D2" />
      <CalculadoraCombustivel />
    </PaperProvider>
  );
}

function CalculadoraCombustivel() {
  const [precoEtanol, setPrecoEtanol] = useState('');
  const [precoGasolina, setPrecoGasolina] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);

  const calcularPercentual = () => {
    // Validação dos campos
    if (!precoEtanol || !precoGasolina) {
      Alert.alert('Erro', 'Por favor, informe o preço do etanol e da gasolina.');
      return;
    }

    const etanol = parseFloat(precoEtanol.replace(',', '.'));
    const gasolina = parseFloat(precoGasolina.replace(',', '.'));

    // Validação de valores zerados ou inválidos
    if (isNaN(etanol) || isNaN(gasolina) || etanol <= 0 || gasolina <= 0) {
      Alert.alert(
        'Erro',
        'Por favor, informe valores válidos maiores que zero.',
      );
      return;
    }

    // Cálculo do percentual
    const percentual = (etanol / gasolina) * 100;

    // Recomendação
    const recomendacao = percentual <= 70 ? 'etanol' : 'gasolina';

    setResultado(
      `Percentual: ${percentual.toFixed(2)}%\n\nRecomendação: Use ${recomendacao}!`,
    );
  };

  const limparCampos = () => {
    setPrecoEtanol('');
    setPrecoGasolina('');
    setResultado(null);
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Calculadora de Combustível" />
      </Appbar.Header>

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Card style={styles.card}>
            <Card.Title title="Comparação Etanol x Gasolina" />
            <Card.Content>
              <Paragraph style={styles.description}>
                Informe o preço do litro do etanol e da gasolina para descobrir
                qual combustível é mais vantajoso.
              </Paragraph>

              <TextInput
                label="Preço do Etanol (R$)"
                value={precoEtanol}
                onChangeText={setPrecoEtanol}
                keyboardType="numeric"
                mode="outlined"
                style={styles.input}
                left={<TextInput.Icon icon="gas-station" />}
              />

              <TextInput
                label="Preço da Gasolina (R$)"
                value={precoGasolina}
                onChangeText={setPrecoGasolina}
                keyboardType="numeric"
                mode="outlined"
                style={styles.input}
                left={<TextInput.Icon icon="gas-station" />}
              />

              <View style={styles.buttonContainer}>
                <Button
                  mode="contained"
                  onPress={calcularPercentual}
                  style={styles.button}
                  icon="calculator">
                  Calcular
                </Button>

                <Button
                  mode="outlined"
                  onPress={limparCampos}
                  style={styles.button}
                  icon="refresh">
                  Limpar
                </Button>
              </View>

              {resultado && (
                <Card style={styles.resultCard}>
                  <Card.Content>
                    <Text style={styles.resultText}>{resultado}</Text>
                  </Card.Content>
                </Card>
              )}
            </Card.Content>
          </Card>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  description: {
    marginBottom: 16,
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
  },
  input: {
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 16,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
  resultCard: {
    backgroundColor: '#e8f5e8',
    borderColor: '#4caf50',
    borderWidth: 1,
  },
  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2e7d32',
  },
});

export default App;
