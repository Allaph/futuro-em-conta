import { useEffect, useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useCompras } from '@/contexts/ComprasContext';

export default function CadastrarScreen() {
  const { adicionarCompra, editarCompra } = useCompras();

  const { id, mercado: mercadoParam, produto: produtoParam, valor: valorParam, data: dataParam, modo } =
    useLocalSearchParams<{
      id?: string;
      mercado?: string;
      produto?: string;
      valor?: string;
      data?: string;
      modo?: string;
    }>();

  const emEdicao = modo === 'editar' && !!id;

  const [mercado, setMercado] = useState('');
  const [produto, setProduto] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState('');

  useEffect(() => {
    if (emEdicao) {
      setMercado(mercadoParam ?? '');
      setProduto(produtoParam ?? '');
      setValor(valorParam ?? '');
      setData(dataParam ?? '');
    }
  }, [emEdicao, mercadoParam, produtoParam, valorParam, dataParam]);

  async function salvarCompra() {
    if (!mercado || !produto || !valor || !data) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    const compraFormatada = {
      mercado: mercado.trim(),
      produto: produto.trim(),
      valor,
      data,
    };

    try {
      if (emEdicao && id) {
        await editarCompra(id, compraFormatada);
        Alert.alert('Sucesso', 'Compra atualizada com sucesso!');
      } else {
        await adicionarCompra(compraFormatada);
        Alert.alert('Sucesso', 'Compra salva com sucesso!');
      }

      setMercado('');
      setProduto('');
      setValor('');
      setData('');

      router.replace('/historico');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a compra.');
    }
  }

  function formatarData(texto: string) {
    const numeros = texto.replace(/\D/g, '');
    let dataFormatada = numeros;

    if (numeros.length > 2) {
      dataFormatada = `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
    }

    if (numeros.length > 4) {
      dataFormatada = `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4, 8)}`;
    }

    setData(dataFormatada);
  }

  function formatarValor(texto: string) {
    const numeros = texto.replace(/\D/g, '');

    if (!numeros) {
      setValor('');
      return;
    }

    const valorNumerico = Number(numeros) / 100;

    const valorFormatado = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valorNumerico);

    setValor(valorFormatado);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        {emEdicao ? 'Editar compra' : 'Cadastrar compra'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do mercado"
        value={mercado}
        onChangeText={setMercado}
      />

      <TextInput
        style={styles.input}
        placeholder="Nome do produto"
        value={produto}
        onChangeText={setProduto}
      />

      <TextInput
        style={styles.input}
        placeholder="Valor pago"
        value={valor}
        onChangeText={formatarValor}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Data da compra (dd/mm/aaaa)"
        value={data}
        onChangeText={formatarData}
        keyboardType="number-pad"
        maxLength={10}
      />

      <TouchableOpacity style={styles.botao} onPress={salvarCompra}>
        <Text style={styles.textoBotao}>
          {emEdicao ? 'Atualizar compra' : 'Salvar compra'}
        </Text>
      </TouchableOpacity>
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
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9D6EA',
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#1F3C88',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});