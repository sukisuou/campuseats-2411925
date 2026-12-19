import { useCallback, useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export function CartProvider({ children }) {
    const [cart, setCart] = useLocalStorage('campuseats-cart', [])
    // useCallback: the SAME function every render, so memo(MenuItemCard) can skip work.
    const addToCart = useCallback((item) => {
        setCart((prev) => {
            const existing = prev.find((line) => line.item.id === item.id)
            if (existing) return prev.map((line) => (line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line))
            return [...prev, { item, qty: 1 }]
        })
    }, [setCart])

    const changeQty = useCallback((itemId, delta) => {
        setCart((prev) => prev
            .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
            .filter((line) => line.qty > 0))
    }, [setCart])

    const removeFromCart = useCallback((itemId) => {
        setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    }, [setCart])

    // TODO 1: const clearCart = useCallback(...) Hint: same shape, body is setCart([])
    const clearCart = useCallback(() => {
        setCart([])
    }, [setCart])

    // useMemo: a new value object only when the cart changes.
    const value = useMemo(() => {
        const count = cart.reduce((sum, line) => sum + line.qty, 0)
        const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
        return { cart, count, total, addToCart, changeQty, removeFromCart, clearCart }
    }, [cart, addToCart, changeQty, removeFromCart, clearCart])

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}


// import { CartContext } from './cart-context.js'
// import { useLocalStorage } from '../hooks/useLocalStorage.js'

// export function CartProvider({ children }) {
//     const [cart, setCart] = useLocalStorage('cart', [])

//     const count = cart.reduce((sum, line) => sum + line.qty, 0)
//     const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

//     //just change name from main, rest just copy
//     function addToCart(item) {
//         setCart((prev) => {
//             const existing = prev.find((line) => line.item.id === item.id)
//             if (existing) {
//             // Already in the cart: copy every line, and add 1 to the matching one
//                 return prev.map((line) => line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line)
//             }

//             return [...prev, { item, qty: 1 }] // new line
//         })
//     }
//     function changeQty(itemId, delta) { // delta is +1 or -1
//         setCart((prev) =>
//         prev
//             .map((line) => line.item.id === itemId ? { ...line, qty: line.qty + delta } : line)
//             .filter((line) => line.qty > 0) // qty 0 means the line disappears
//         )
//     }
//     function removeFromCart(itemId) {
//         setCart((prevCart) => prevCart.filter((line) => line.item.id !== itemId))
//     }

//     // handles order
//     function clearCart() {
//         setCart([])
//     }

//     return (
//         <CartContext.Provider value={{ cart, count, total, addToCart, changeQty, removeFromCart, clearCart }}>
//             {children}
//         </CartContext.Provider>
//     )
// }