import { useEffect, useState } from 'react';
import { getProducts } from '../services/api';

/**
 * Busca o estoque real no backend e devolve, para cada produto (por id),
 * os tamanhos que ainda têm unidades disponíveis.
 *
 *   estoque = { 2: ['M', 'G'], 3: ['P', 'M', 'G'] }
 *
 * Enquanto carrega ou se a API falhar, `estoque` fica null e as telas usam
 * o `tamanhosDisponiveis` fixo de data/products.js como fallback.
 */
export const useEstoque = () => {
    const [estoque, setEstoque] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ativo = true;

        getProducts()
            .then((produtos) => {
                if (!ativo || !Array.isArray(produtos)) return;

                const mapa = {};
                produtos.forEach((p) => {
                    const variants = Array.isArray(p.variants) ? p.variants : [];
                    mapa[p.id] = variants.length > 0
                        ? variants.filter((v) => v.availableStock > 0).map((v) => v.size.toUpperCase())
                        : (p.availableStock > 0 ? ['UNICO'] : []);
                });
                setEstoque(mapa);
            })
            .catch((err) => {
                console.error('Erro ao buscar estoque:', err);
                if (ativo) setError(err.message);
            })
            .finally(() => {
                if (ativo) setLoading(false);
            });

        return () => { ativo = false; };
    }, []);

    return { estoque, loading, error };
};

/**
 * Junta o produto local (imagens, textos) com o estoque vindo do backend.
 * Produto que não existe no backend é tratado como indisponível.
 */
export const comEstoque = (produto, estoque) => {
    if (!produto || !estoque) return produto;
    return { ...produto, tamanhosDisponiveis: estoque[produto.id] ?? [] };
};
