import { useLoaderData, Link } from 'react-router'

export default function ProductPage() {
  const { products } = useLoaderData()

  return (
    <div>
      <h1>Product List</h1>
      <div style={{
        display: 'flex',
        flexWrap:'wrap',
        gap: '20px',
        padding: '20px'
      }}>
        {products.map((item) => (
          <div key={item.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px' }}>
            <img src={item.thumbnail} alt={item.title} style={{ width: '100%', height: '200px', objectFit: 'cover'}} />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <Link to={`/product/${item.id}`}>View Detail</Link>
          </div>
        ))}
      </div>
    </div>
  )
}