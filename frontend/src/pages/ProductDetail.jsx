import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../api/apiClient';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getProduct(id)
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Product not found.');
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await api.deleteProduct(id);
      navigate('/');
    }
  };

  if (loading) return <p>Loading...</p >;
  if (error) return <p style={{ color: 'red' }}>{error}</p >;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
      <h2>Product Details</h2>
      <div style={{ marginTop: '20px', lineHeight: '1.8' }}>
        <p><strong>Name:</strong> {product.name}</p >
        <p><strong>Price:</strong> ${product.price}</p >
        <p><strong>Category ID:</strong> {product.category_id}</p >
        <p><strong>Created At:</strong> {new Date(product.created_at).toLocaleString()}</p >
      </div>
      
      <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
        <Link to={`/products/${id}/edit`} style={{ padding: '8px 16px', background: '#ffc107', color: 'black', textDecoration: 'none', borderRadius: '4px' }}>Edit</Link>
        <button onClick={handleDelete} style={{ padding: '8px 16px', background: 'red', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
        <Link to="/" style={{ padding: '8px 16px', background: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Back to List</Link>
      </div>
    </div>
  );
}