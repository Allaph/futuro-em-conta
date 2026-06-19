import { Alert, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function DetalhesScreen() {
  const params = useLocalSearchParams<{
    id?: string;
    produto?: string;
    mercado?: string;
    valor?: string;
    data?: string;
  }>();

  const id = params.id ?? '';
  const produto = params.produto ?? '';
  const mercado = params.mercado ?? '';
  const valor = params.valor ?? '';
  const data = params.data ?? '';

  async function compartilharCompra() {
    try {
      await Share.share({
        message: `Compra registrada no Futuro em Conta:
Produto: ${produto}
Mercado: ${mercado}
Valor: ${valor}
Data: ${data}`,
      });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível compartilhar a compra.');
    }
  }

  function editarCompra() {
    router.push({
      pathname: '/cadastrar',
      params: {
        id,
        produto,
        mercado,
        valor,
        data,
        modo: 'editar',
      },
    });
  }

  const semDados = !produto && !mercado && !valor && !data;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Detalhes da compra</Text>

      {semDados ? (
        <View style={styles.card}>
          <Text style={styles.produto}>Nenhuma compra carregada</Text>
          <Text style={styles.info}>
            A tela foi aberta sem os dados esperados.
          </Text>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.produto}>{produto || 'Produto não informado'}</Text>
          <Text style={styles.info}>Mercado: {mercado || 'Não informado'}</Text>
          <Text style={styles.info}>Valor: {valor || 'Não informado'}</Text>
          <Text style={styles.info}>Data: {data || 'Não informada'}</Text>
        </View>
      )}

      {!semDados && (
        <>
          <TouchableOpacity style={styles.botao} onPress={compartilharCompra}>
            <Text style={styles.textoBotao}>Compartilhar compra</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoSecundario} onPress={editarCompra}>
            <Text style={styles.textoBotaoSecundario}>Editar compra</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB',
    padding: 24,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F3C88',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#D9E2F2',
    marginBottom: 20,
  },
  produto: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F3C88',
    marginBottom: 12,
    textAlign: 'center',
  },
  info: {
    fontSize: 16,
    color: '#333333',
    marginBottom: 8,
  },
  botao: {
    backgroundColor: '#1F3C88',
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 12,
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
    borderRadius: 10,
  },
  textoBotaoSecundario: {
    color: '#1F3C88',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});