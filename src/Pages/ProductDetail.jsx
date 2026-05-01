import { useLoaderData, useNavigate } from 'react-router'
import { useCartStore } from '../store/cartStore'

export default function ProductDetail() {
  const product = useLoaderData()
  const navigate = useNavigate()
  const addToCart = useCartStore((state) => state.addToCart)

  const handleAdd = () => {
    addToCart(product)
    alert('Added to cart!')
    navigate('/') 
  }

  return (
    <div>
      <img src={product.thumbnail} alt={product.title} style={{ width: '250px' }} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p><b>Price: ${product.price}</b></p>
      <button onClick={handleAdd}>Add to Cart</button>
    </div>
  )
}