import { Alert, FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useCompras } from '@/contexts/ComprasContext';

export default function HistoricoScreen() {
  const { compras, excluirCompra } = useCompras();

  function confirmarExclusao(id: string, produto: string) {
    Alert.alert(
      'Excluir compra',
      `Deseja realmente excluir a compra de ${produto}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await excluirCompra(id);
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir a compra.');
            }
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Histórico de compras</Text>

      <FlatList
        data={compras}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nenhuma compra registrada</Text>
            <Text style={styles.emptyText}>
              Adicione sua primeira compra para começar o histórico.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: '/detalhes',
                params: {
                  id: item.id,
                  mercado: item.mercado,
                  produto: item.produto,
                  valor: item.valor,
                  data: item.data,
                },
              })
            }
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressionado,
            ]}
          >
            <Text style={styles.produto}>{item.produto}</Text>
            <Text style={styles.info}>Mercado: {item.mercado}</Text>
            <Text style={styles.info}>Valor: {item.valor}</Text>
            <Text style={styles.info}>Data: {item.data}</Text>

            <TouchableOpacity
              style={styles.botaoExcluir}
              onPress={() => confirmarExclusao(item.id, item.produto)}
            >
              <Text style={styles.textoBotaoExcluir}>Excluir</Text>
            </TouchableOpacity>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB',
    padding: 24,
    paddingTop: 12,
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
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#D9E2F2',
  },
  cardPressionado: {
    opacity: 0.85,
  },
  produto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F3C88',
    marginBottom: 8,
  },
  info: {
    fontSize: 15,
    color: '#333333',
    marginBottom: 4,
  },
  botaoExcluir: {
    marginTop: 12,
    backgroundColor: '#FDEAEA',
    paddingVertical: 10,
    borderRadius: 8,
  },
  textoBotaoExcluir: {
    color: '#C62828',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#D9E2F2',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F3C88',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: '#333333',
    textAlign: 'center',
  },
});