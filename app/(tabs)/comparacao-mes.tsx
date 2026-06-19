import { SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCompras } from '@/contexts/ComprasContext';

type Compra = {
  id: string;
  mercado: string;
  produto: string;
  valor: string;
  data: string;
};

type SecaoMes = {
  title: string;
  total: string;
  data: Compra[];
};

export default function ComparacaoMesScreen() {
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

  function gerarChaveMes(data: string) {
    const [, mes, ano] = data.split('/');
    return `${ano}-${mes}`;
  }

  function formatarTituloMes(chave: string) {
    const [ano, mes] = chave.split('-');
    const nomesMeses = [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ];

    return `${nomesMeses[Number(mes) - 1]} / ${ano}`;
  }

  function ordenarDataBr(data: string) {
    const [dia, mes, ano] = data.split('/');
    return `${ano}-${mes}-${dia}`;
  }

  function montarSecoes(): SecaoMes[] {
    const agrupado = compras.reduce((acc, compra) => {
      const chaveMes = gerarChaveMes(compra.data);

      if (!acc[chaveMes]) {
        acc[chaveMes] = [];
      }

      acc[chaveMes].push(compra);
      return acc;
    }, {} as Record<string, Compra[]>);

    return Object.keys(agrupado)
      .sort((a, b) => (a < b ? 1 : -1))
      .map((chaveMes) => {
        const comprasDoMes = agrupado[chaveMes].sort((a, b) =>
          ordenarDataBr(a.data) < ordenarDataBr(b.data) ? 1 : -1
        );

        const totalMes = comprasDoMes.reduce((total, compra) => {
          return total + valorParaNumero(compra.valor);
        }, 0);

        return {
          title: formatarTituloMes(chaveMes),
          total: `R$ ${totalMes.toFixed(2).replace('.', ',')}`,
          data: comprasDoMes,
        };
      });
  }

  const secoes = montarSecoes();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Comparação por mês</Text>

      <SectionList
        sections={secoes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nenhuma compra registrada</Text>
            <Text style={styles.emptyText}>
              Cadastre compras para visualizar a organização por mês.
            </Text>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionTotal}>Total: {section.total}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.produto}>{item.produto}</Text>
            <Text style={styles.info}>Mercado: {item.mercado}</Text>
            <Text style={styles.info}>Valor: {item.valor}</Text>
            <Text style={styles.info}>Data: {item.data}</Text>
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
  sectionHeader: {
    backgroundColor: '#DCE6F8',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F3C88',
  },
  sectionTotal: {
    fontSize: 15,
    color: '#333333',
    marginTop: 4,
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