import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:3001/api/v1/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => setError("Cannot connect to backend. Is Rails running on port 3001?"))
  }, [])

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Perfume Store</h1>
      
      {error && <p style={{ color: 'red' }}>{error}</p >}

      <h2>Products List</h2>
      <ul>
        {products.map(product => (
          <li key={product.id} style={{ marginBottom: '10px' }}>
            <strong>{product.name}</strong> - ${product.price} 
            (Category ID: {product.category_id})
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App