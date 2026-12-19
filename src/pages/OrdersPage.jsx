import { useMyOrders } from '../hooks/useMyOrders'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export function OrdersPage() {
    const { orders, loading, error } = useMyOrders()

    if(loading) return <Loading/>
    if(error) return <ErrorMessage message = {error} onRetry = {reload} />
        
    // catch null or zero order
    if(!orders || orders.length === 0){
        return (
            <div>
                <h2>Orders</h2>
                <p className = "muted">No past orders yet.</p>
            </div>
        )
    }

    return (
        <div>
            <ul className="order-list">
                {orders.map((order) => (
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
        </div>
    )
}