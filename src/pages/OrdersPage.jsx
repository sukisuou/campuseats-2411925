import { useMyOrders } from '../hooks/useMyOrders'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export function OrdersPage() {
    const { activeOrders, historyOrders, loading, error } = useMyOrders()

    if(loading) return <Loading/>
    if(error) return <ErrorMessage message = {error} />

    return (
        <div>
            <h2>Active Orders</h2>
            { activeOrders.length === 0 ? (
                <p className = "muted">No active orders.</p>
            ) : (
                <ul className="order-list">
                    {activeOrders.map((order) => (
                        <div key={order.id} className="card">
                            <p className="cart-name">{order.vendorName} · pickup {order.pickupTime}</p>
                            <p className="muted">{order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</p>
                            <p className="muted">Placed {order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'}</p>
                            <p className="price">RM {order.total.toFixed(2)}</p>
                            <OrderStatus status={order.status} />
                            {order.status === 'Received' && <OrderActions order={order} />}
                        </div>
                    ))}
                </ul>
            )}

            <h2>History</h2>
            { historyOrders.length === 0 ? (
                <p className = "muted">No past orders yet.</p>
            ) : (
                <ul className="order-list">
                    {historyOrders.map((order) => (
                        <div key={order.id} className="card">
                            <p className="cart-name">{order.vendorName} · pickup {order.pickupTime}</p>
                            <p className="muted">{order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</p>
                            <p className="muted">Placed {order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'}</p>
                            <p className="price">RM {order.total.toFixed(2)}</p>
                            <OrderStatus status={order.status} />
                        </div>
                    ))}
                </ul>
            )}
        </div>
    )
}