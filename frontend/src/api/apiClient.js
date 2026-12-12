const BASE_URL = 'http://localhost:3001/api/v1';

export const api = {
  getProducts: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const response = await fetch(`${BASE_URL}/products?${query}`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },

  getProduct: async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    return response.json();
  },
  
  createProduct: async (data) => {
    const response = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product: data }),
    });
    const result = await response.json();
    if (!response.ok) throw result;
    return result;
  },

  updateProduct: async (id, data) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product: data }),
    });
    const result = await response.json();
    if (!response.ok) throw result;
    return result;
  },

  deleteProduct: async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Failed to delete');
    return true;
  }
};