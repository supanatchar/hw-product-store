import { createBrowserRouter } from 'react-router'
import Layout from '../components/Layout'
import ProductPage from '../pages/ProductPage'
import ProductDetail from '../pages/ProductDetail'
import CartPage from '../pages/CartPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <ProductPage />,
        loader: async () => {
          const res = await fetch('https://dummyjson.com/products')
          return res.json()
        }
      },
      {
        path: 'product/:id',
        element: <ProductDetail />,
        loader: async ({ params }) => {
          const res = await fetch(`https://dummyjson.com/products/${params.id}`)
          return res.json()
        }
      },
      {
        path: 'cart',
        element: <CartPage />
      }
    ]
  }
])