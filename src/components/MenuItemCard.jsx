import { memo } from 'react'
import { DISCOUNT } from "./DailySpecial"
import { useAuth } from '../hooks/useAuth.js'
import { useVendors } from '../hooks/useVendors.js'
import { formatCountdown } from '../features.js'

function MenuItemCard({ item, onAdd }) {
    const { user } = useAuth()
    const { vendors } = useVendors()
    const itemVendor = vendors.find((v) => v.id === item.vendorId)

    const isDrink = item.category === 'Drinks'
    const getDiscount = isDrink && user && itemVendor?.special && (formatCountdown(itemVendor?.specialEndsAt?.toMillis()) !== 'Ended')
    const finalPrice = (getDiscount) ? item.price * ((100 - DISCOUNT) / 100) : item.price

    return (
        <article className = "card menu-card">
            <div className = "thumb" aria-hidden = "true">{item.name.charAt(0)}</div>
            <h3>{item.name}</h3>
            <p className = "muted">{item.description}</p>
            <p className = "price">
                {(getDiscount) ? (
                    <>
                        <span className = "muted" style = {{ textDecoration: 'line-through', marginRight: '0.5rem' }}>
                            RM {item.price.toFixed(2)}
                        </span>
                        <span>🔥RM {finalPrice.toFixed(2)}</span>
                    </>
                ) : (`RM ${item.price.toFixed(2)}`)}
                <span className = "muted" style = {{ float: 'right' }}>[{item.category}]</span>
            </p>
            <button className = "btn" disabled = {!item.available} onClick={() => onAdd({ ...item, price: finalPrice })} >
                {item.available ? 'Add to cart' : 'Sold out'}
            </button>
        </article>
    )
}

export default memo(MenuItemCard)   // re-render only when item or onAdd change