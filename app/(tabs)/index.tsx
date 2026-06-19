import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Futuro em Conta</Text>
      <Text style={styles.subtitulo}>
        Acompanhe preços, compare compras e economize melhor a cada mês.
      </Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/cadastrar')}>
        <Text style={styles.textoBotao}>Cadastrar compra</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoSecundario}
        onPress={() => router.push('/historico')}>
        <Text style={styles.textoBotaoSecundario}>Ver histórico</Text>
      </TouchableOpacity>

      <TouchableOpacity
          style={styles.botaoSecundario}
         onPress={() => router.push('/comparacao-produto')}>
         <Text style={styles.textoBotaoSecundario}>Comparar produtos</Text>
      </TouchableOpacity>

      <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => router.push('/comparacao-mes')}>
           <Text style={styles.textoBotaoSecundario}>Comparar por mês</Text>
      </TouchableOpacity>

      <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => router.push('/resumo-geral')}>
          <Text style={styles.textoBotaoSecundario}>Resumo geral</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1F3C88',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  botao: {
    backgroundColor: '#1F3C88',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 10,
    marginBottom: 4,
    width: '80%',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  botaoSecundario: {
    backgroundColor: '#DCE6F8',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 10,
    width: '80%',
    marginTop: 12,
  },
  textoBotaoSecundario: {
    color: '#1F3C88',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});