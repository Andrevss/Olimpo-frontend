// Cliente da API do backend (Olimpo.ProductAPI)
// Configure REACT_APP_BACKEND_URL no .env (local) e nas variáveis de ambiente da Vercel.
const BACKEND_URL = (process.env.REACT_APP_BACKEND_URL || '').replace(/\/+$/, '');

export class ApiError extends Error {
    constructor(message, status, data) {
        super(message);
        this.status = status;
        this.data = data;
    }
}

const request = async (path, options = {}) => {
    if (!BACKEND_URL) {
        throw new ApiError('REACT_APP_BACKEND_URL não configurada', 0);
    }

    let response;
    try {
        response = await fetch(`${BACKEND_URL}${path}`, {
            ...options,
            headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
        });
    } catch (err) {
        throw new ApiError('Não foi possível conectar ao servidor. Tente novamente em instantes.', 0);
    }

    const text = await response.text();
    let data = null;
    try {
        data = text ? JSON.parse(text) : null;
    } catch {
        data = null;
    }

    if (!response.ok) {
        const firstError = Array.isArray(data?.errors) ? data.errors[0]?.message : null;
        throw new ApiError(firstError || data?.message || `Erro ${response.status}`, response.status, data);
    }

    return data;
};

// GET /api/products -> lista de produtos com variações (estoque por tamanho)
export const getProducts = () => request('/api/products');

// POST /api/orders -> cria o pedido, reserva o estoque e devolve { paymentUrl, ... }
export const createOrder = (payload) =>
    request('/api/orders', { method: 'POST', body: JSON.stringify(payload) });
