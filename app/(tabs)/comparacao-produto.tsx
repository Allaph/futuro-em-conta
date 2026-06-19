import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCompras } from '@/contexts/ComprasContext';

type ComparacaoItem = {
  produto: string;
  atual: string;
  anterior: string;
  diferenca: string;
};

export default function ComparacaoProdutoScreen() {
  const { compras } = useCompras();

  function converterValorParaNumero(valor: string) {
    return Number(
      valor
        .replace('R$', '')
        .replace(/\s/g, '')
        .replace('.', '')
        .replace(',', '.')
    );
  }

  function montarComparacao(): ComparacaoItem[] {
    const agrupado = compras.reduce((acc, compra) => {
      const chave = compra.produto.trim().toLowerCase();

      if (!acc[chave]) {
        acc[chave] = [];
      }

      acc[chave].push(compra);
      return acc;
    }, {} as Record<string, typeof compras>);

    const resultado: ComparacaoItem[] = [];

    Object.values(agrupado).forEach((lista) => {
      if (lista.length < 2) return;

      const atual = lista[0];
      const anterior = lista[1];

      const valorAtual = converterValorParaNumero(atual.valor);
      const valorAnterior = converterValorParaNumero(anterior.valor);
      const diferenca = valorAtual - valorAnterior;

      resultado.push({
        produto: atual.produto,
        atual: atual.valor,
        anterior: anterior.valor,
        diferenca:
          diferenca > 0
            ? `+ R$ ${diferenca.toFixed(2).replace('.', ',')}`
            : diferenca < 0
            ? `- R$ ${Math.abs(diferenca).toFixed(2).replace('.', ',')}`
            : 'Sem alteração',
      });
    });

    return resultado;
  }

  const comparacoes = montarComparacao();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Comparação por produto</Text>

      <FlatList
        data={comparacoes}
        keyExtractor={(item) => item.produto}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Ainda não há comparação disponível</Text>
            <Text style={styles.emptyText}>
              Cadastre o mesmo produto mais de uma vez para comparar preços.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.produto}>{item.produto}</Text>
            <Text style={styles.info}>Último valor: {item.atual}</Text>
            <Text style={styles.info}>Valor anterior: {item.anterior}</Text>
            <Text style={styles.diferenca}>Diferença: {item.diferenca}</Text>
          </View>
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
  diferenca: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1F3C88',
    marginTop: 6,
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