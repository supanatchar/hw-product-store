import { Outlet, NavLink } from 'react-router'
import { useCartStore } from '../store/cartStore'

export default function Layout() {
  const cart = useCartStore((state) => state.cart)

  return (
    <div style={{ padding: '20px' }}>
      <nav style={{ display: 'flex', gap: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        <NavLink to="/">Shop</NavLink>
        <NavLink to="/cart">Cart ({cart.length})</NavLink>
      </nav>
      <main style={{ marginTop: '20px' }}>
        <Outlet />
      </main>
    </div>
  )
}