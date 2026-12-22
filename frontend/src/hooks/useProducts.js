import { useEffect, useState } from 'react';
import { getProducts } from '../services/api';

/**
 * Busca o estoque e o preço reais no backend e devolve, para cada produto (por id),
 * os tamanhos que ainda têm unidades disponíveis e o preço cadastrado no banco.
 *
 *   estoque = { 2: { tamanhos: ['M', 'G'], preco: 99.9 } }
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
                    mapa[p.id] = {
                        tamanhos: variants.length > 0
                            ? variants.filter((v) => v.availableStock > 0).map((v) => v.size.toUpperCase())
                            : (p.availableStock > 0 ? ['UNICO'] : []),
                        preco: Number(p.price),
                    };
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

// 89.9 -> "R$ 89,90" (mesmo formato de data/products.js, que o carrinho sabe somar)
const formatarPreco = (valor) => `R$ ${valor.toFixed(2).replace('.', ',')}`;

/**
 * Junta o produto local (imagens, textos) com o estoque e o preço vindos do backend.
 * O preço do banco é o que o Mercado Pago cobra, então é ele que deve aparecer no site.
 * Produto que não existe no backend é tratado como indisponível.
 */
export const comEstoque = (produto, estoque) => {
    if (!produto || !estoque) return produto;

    const dadosBanco = estoque[produto.id];
    if (!dadosBanco) return { ...produto, tamanhosDisponiveis: [] };

    return {
        ...produto,
        tamanhosDisponiveis: dadosBanco.tamanhos,
        preco: Number.isFinite(dadosBanco.preco) && dadosBanco.preco > 0
            ? formatarPreco(dadosBanco.preco)
            : produto.preco,
    };
};
