import { useEffect, useState } from 'react'
import { subscribeToMyOrders } from '../services/orders.js'
import { useAuth } from './useAuth.js'

export function useMyOrders() {
    const { user } = useAuth()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const activeOrders = orders.filter((o) => o.status !== 'Collected')
    const historyOrders = orders.filter((o) => o.status === 'Collected')

    useEffect(() => {
        if (!user) return

        const unsubscribe = subscribeToMyOrders(
            user.uid,
            (data) => { setOrders(data); setLoading(false) },
            (err) => { setError(err.message); setLoading(false) },
        )
        return unsubscribe
    }, [user])

    return { orders, activeOrders, historyOrders, loading, error }
}