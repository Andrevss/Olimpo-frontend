import React, { createContext, useContext, useEffect, useState } from 'react'
import { getProdutoPorId } from '../data/products';

export const CartContext = createContext();

const CART_STORAGE_KEY = 'cart';
// O carrinho expira 30 minutos depois da ÚLTIMA alteração (adicionar, remover, mudar quantidade).
// Só abrir ou recarregar o site não renova o prazo.
const CART_TTL_MINUTES = 30;
const CART_TTL_MS = CART_TTL_MINUTES * 60 * 1000;

// Lê o carrinho salvo. Retorna { items, expiresAt } ou vazio se não existir / tiver expirado.
const getCartFromStorage = () => {
    const vazio = { items: [], expiresAt: null };
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!savedCart) {
        return vazio;
    }

    try {
        const parsed = JSON.parse(savedCart);

        if (parsed && !Array.isArray(parsed) && Array.isArray(parsed.items)) {
            // Carrinhos salvos com a regra antiga (48h) ficam com no máximo 30 min a partir de agora
            const expiresAt = typeof parsed.expiresAt === 'number'
                ? Math.min(parsed.expiresAt, Date.now() + CART_TTL_MS)
                : null;

            if (expiresAt !== null && Date.now() > expiresAt) {
                localStorage.removeItem(CART_STORAGE_KEY);
                return vazio;
            }

            return { items: parsed.items, expiresAt };
        }

        // Formato legado (array simples, sem prazo): descarta
        localStorage.removeItem(CART_STORAGE_KEY);
        return vazio;
    } catch (error) {
        localStorage.removeItem(CART_STORAGE_KEY);
        return vazio;
    }
};

export const CartProvider = ({ children }) => {

    const [expiresAt, setExpiresAt] = useState(() => getCartFromStorage().expiresAt);

    const [cartItems, setCartItem] = useState(() => {
        const parsedCart = getCartFromStorage().items;

        // Reconstrói os itens do carrinho com os dados completos dos produtos
        return parsedCart.map(item => {
            const produto = getProdutoPorId(item.id);

            if (!produto) {
                return null;
            }

            return {
                ...produto,
                tamanho: item.tamanho,
                quantidade: item.quantidade
            };
        }).filter(Boolean);
    });

    useEffect(() => {
        if (cartItems.length === 0) {
            localStorage.removeItem(CART_STORAGE_KEY);
            setExpiresAt(null);
            return;
        }

        // Salva apenas id, tamanho e quantidade no localStorage
        const items = cartItems.map(item => ({
            id: item.id,
            tamanho: item.tamanho,
            quantidade: item.quantidade
        }));

        const salvo = getCartFromStorage();
        const mesmoConteudo = salvo.expiresAt && JSON.stringify(salvo.items) === JSON.stringify(items);
        const novoPrazo = mesmoConteudo ? salvo.expiresAt : Date.now() + CART_TTL_MS;

        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({
            updatedAt: Date.now(),
            expiresAt: novoPrazo,
            items
        }));
        setExpiresAt(novoPrazo);
    }, [cartItems]);

    useEffect(() => {
        if (!expiresAt) return;

        const expirarSeVenceu = () => {
            if (Date.now() >= expiresAt) setCartItem([]);
        };

        const timer = setTimeout(expirarSeVenceu, Math.max(0, expiresAt - Date.now()));
        document.addEventListener('visibilitychange', expirarSeVenceu);
        window.addEventListener('focus', expirarSeVenceu);

        return () => {
            clearTimeout(timer);
            document.removeEventListener('visibilitychange', expirarSeVenceu);
            window.removeEventListener('focus', expirarSeVenceu);
        };
    }, [expiresAt]);

    const addToCart = (produto, tamanho) => {
        
        setCartItem((prevItems) => {
            const existingItem = prevItems.find(
                item => item.id === produto.id && item.tamanho === tamanho
            );

            if (existingItem) {
                return prevItems.map(item =>
                    item.id === produto.id && item.tamanho === tamanho
                        ? { ...item, quantidade: item.quantidade + 1 }
                        : item
                );
            }

            return [
                ...prevItems,
                {
                    ...produto,
                    tamanho,
                    quantidade: 1,
                    imagemFrente: produto.imagemFrente
                }
            ];
        });
    };

    const decreaseQuantity = (produtoId, tamanho) => {
        setCartItem((prevItems) => {
            return prevItems.flatMap(item => {
                if (item.id === produtoId && item.tamanho === tamanho) {
                    if (item.quantidade > 1) {
                        return { ...item, quantidade: item.quantidade - 1 };
                    }

                    return [];
                }
                return item;
            });
        });
    };

    const increaseQuantity = (id, tamanho) => {
        setCartItem((prevItems) =>
            prevItems.map(item =>
                item.id === id && item.tamanho === tamanho
                    ? { ...item, quantidade: item.quantidade + 1 }
                    : item
            )
        );
    };

    const removeFromCart = (produtoId, tamanho) => {
        setCartItem((prevItems) =>
            prevItems.filter(item => !(item.id === produtoId && item.tamanho === tamanho))
        );
    };

    const clearCart = () => {
        setCartItem([]);
    };

    const cartCount = cartItems.reduce((total, item) => total + item.quantidade, 0)

    return (
        <CartContext.Provider value={{ cartItems, addToCart, cartCount, decreaseQuantity, increaseQuantity, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext);