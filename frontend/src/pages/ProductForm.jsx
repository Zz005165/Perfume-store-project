import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { api } from '../api/apiClient';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({ name: '', price: '', category_id: '1' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);

  useEffect(() => {
    if (isEditing) {
      api.getProduct(id)
        .then(data => {
          setFormData({ name: data.name, price: data.price, category_id: data.category_id.toString() });
          setFetching(false);
        })
        .catch(() => {
          alert('Failed to load product details.');
          navigate('/');
        });
    }
  }, [id, isEditing, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.price || isNaN(formData.price) || Number(formData.price) < 0) {
      newErrors.price = 'Price must be a valid positive number.';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await api.updateProduct(id, formData);
      } else {
        await api.createProduct(formData);
      }
      navigate('/');
    } catch (err) {
      if (err.error && Array.isArray(err.error)) {
        const serverErrors = {};
        err.error.forEach(msg => {
          if (msg.includes('Name')) serverErrors.name = msg;
          if (msg.includes('Price')) serverErrors.price = msg;
        });
        setErrors(serverErrors);
      } else {
        alert('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <p>Loading product data...</p >;

  return (
    <div style={{ maxWidth: '500px' }}>
      <h2>{isEditing ? 'Edit Product' : 'Create New Product'}</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Product Name</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            style={{ width: '100%', padding: '8px', border: errors.name ? '1px solid red' : '1px solid #ccc' }}
          />
          {errors.name && <span style={{ color: 'red', fontSize: '12px' }}>{errors.name}</span>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Price ($)</label>
          <input 
            type="number" 
            name="price" 
            value={formData.price} 
            onChange={handleChange} 
            step="0.01"
            style={{ width: '100%', padding: '8px', border: errors.price ? '1px solid red' : '1px solid #ccc' }}
          />
          {errors.price && <span style={{ color: 'red', fontSize: '12px' }}>{errors.price}</span>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Category</label>
          <select 
            name="category_id" 
            value={formData.category_id} 
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="1">Men's Fragrance</option>
            <option value="2">Women's Fragrance</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button 
            type="submit" 
            disabled={loading}
            style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Saving...' : 'Save Product'}
          </button>
          <Link to="/" style={{ padding: '10px 20px', background: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}