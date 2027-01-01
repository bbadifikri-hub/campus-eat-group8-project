import { Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useMyPreorders } from '../features/ramadan/useMyPreorders.js'

function OrdersPage() {
  const { orders } = useCart()
  const preorders = useMyPreorders()

  if (orders.length === 0 && preorders.length === 0) {

    return (
      <section>
        <h2 className="section-title">My orders</h2>
        <p className="muted">No orders yet. <Link to="/">Browse vendors</Link></p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">My orders</h2>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">
              Pickup {order.pickupTime} · Mahallah {order.mahallah}
            </p>
            <p className="muted">
              {order.lines.map((l) => `${l.qty}× ${l.item.name}`).join(', ')}
            </p>
            <p className="price">RM {order.total.toFixed(2)}</p>
          </li>
        ))}
        {/* preorder part for the ramadan list */}
        {preorders.map((p) => (
          <li key={p.id} className="card">
            <p className="cart-name">Pickup {p.date} at {p.time} · Ramadan {p.type}</p>
            <p className="muted">1× {p.note}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default OrdersPage
