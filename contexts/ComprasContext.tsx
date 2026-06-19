import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { onValue, push, ref, remove, set, update } from 'firebase/database';
import { database } from '@/services/firebaseConfig';

type Compra = {
  id: string;
  mercado: string;
  produto: string;
  valor: string;
  data: string;
};

type NovaCompra = Omit<Compra, 'id'>;

type ComprasContextType = {
  compras: Compra[];
  adicionarCompra: (novaCompra: NovaCompra) => Promise<void>;
  excluirCompra: (id: string) => Promise<void>;
  editarCompra: (id: string, compraAtualizada: NovaCompra) => Promise<void>;
};

const ComprasContext = createContext<ComprasContextType | undefined>(undefined);

export function ComprasProvider({ children }: { children: ReactNode }) {
  const [compras, setCompras] = useState<Compra[]>([]);

  useEffect(() => {
    const comprasRef = ref(database, 'compras');

    const unsubscribe = onValue(comprasRef, (snapshot) => {
      const dados = snapshot.val();

      if (!dados) {
        setCompras([]);
        return;
      }

      const listaConvertida: Compra[] = Object.entries(dados).map(([id, compra]: any) => ({
        id,
        ...compra,
      }));

      listaConvertida.sort((a, b) => Number(b.id) - Number(a.id));

      setCompras(listaConvertida);
    });

    return () => unsubscribe();
  }, []);

  async function adicionarCompra(novaCompra: NovaCompra) {
    const comprasRef = ref(database, 'compras');
    const novaCompraRef = push(comprasRef);

    await set(novaCompraRef, novaCompra);
  }

  async function excluirCompra(id: string) {
    const compraRef = ref(database, `compras/${id}`);
    await remove(compraRef);
  }

  async function editarCompra(id: string, compraAtualizada: NovaCompra) {
    const compraRef = ref(database, `compras/${id}`);
    await update(compraRef, compraAtualizada);
  }

  return (
    <ComprasContext.Provider
      value={{ compras, adicionarCompra, excluirCompra, editarCompra }}
    >
      {children}
    </ComprasContext.Provider>
  );
}

export function useCompras() {
  const context = useContext(ComprasContext);

  if (!context) {
    throw new Error('useCompras precisa ser usado dentro de ComprasProvider');
  }

  return context;
}