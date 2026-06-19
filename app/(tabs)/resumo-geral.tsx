import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCompras } from '@/contexts/ComprasContext';

export default function ResumoGeralScreen() {
  const { compras } = useCompras();

  function valorParaNumero(valor: string) {
    return Number(
      valor
        .replace('R$', '')
        .replace(/\s/g, '')
        .replace('.', '')
        .replace(',', '.')
    );
  }

  function formatarMoeda(valor: number) {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor);
  }

  const totalCompras = compras.length;

  const totalGasto = compras.reduce((total, compra) => {
    return total + valorParaNumero(compra.valor);
  }, 0);

  const produtosAgrupados = compras.reduce((acc, compra) => {
    const chave = compra.produto.trim().toLowerCase();
    acc[chave] = (acc[chave] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mercadosAgrupados = compras.reduce((acc, compra) => {
    const chave = compra.mercado.trim();
    acc[chave] = (acc[chave] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const produtoMaisComprado =
    Object.entries(produtosAgrupados).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Nenhum';

  const mercadoMaisFrequente =
    Object.entries(mercadosAgrupados).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Nenhum';

  const ultimaCompra = compras[compras.length - 1];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>Resumo Geral</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Total de compras</Text>
          <Text style={styles.valor}>{totalCompras}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Total gasto</Text>
          <Text style={styles.valor}>{formatarMoeda(totalGasto)}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Produto mais comprado</Text>
          <Text style={styles.valorTexto}>{produtoMaisComprado}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Mercado mais frequente</Text>
          <Text style={styles.valorTexto}>{mercadoMaisFrequente}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Última compra</Text>
          {ultimaCompra ? (
            <>
              <Text style={styles.valorTexto}>{ultimaCompra.produto}</Text>
              <Text style={styles.info}>Mercado: {ultimaCompra.mercado}</Text>
              <Text style={styles.info}>Valor: {ultimaCompra.valor}</Text>
              <Text style={styles.info}>Data: {ultimaCompra.data}</Text>
            </>
          ) : (
            <Text style={styles.valorTexto}>Nenhuma compra registrada</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB',
  },
  content: {
    padding: 24,
    paddingTop: 12,
    paddingBottom: 32,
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
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#D9E2F2',
  },
  label: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 8,
  },
  valor: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1F3C88',
  },
  valorTexto: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F3C88',
  },
  info: {
    fontSize: 15,
    color: '#333333',
    marginTop: 6,
  },
});