// no more button apparently
import { NavLink } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useMyOrders } from '../hooks/useMyOrders.js'
import { useAuth } from '../hooks/useAuth.js'

function Header() {
    const { count } = useCart()
    const { orders } = useMyOrders()
    const { user, role, logout } = useAuth()

    return (
        <header className = "header" style = {{ position: 'sticky', top: 0, zIndex: 1000}}>
            <h1 className = "logo">
                CampusEats
            </h1>
            <nav className = "nav">
                <NavLink to = "/" end className = "link btn">
                    Vendors
                </NavLink>
                <NavLink to = "/orders" className = "link btn">
                    Orders <span className = "badge">{orders?.length ?? 0}</span>
                </NavLink>
                <NavLink to = "/cart" className = "link btn">
                    Cart <span className = "badge">{count}</span>
                </NavLink>

                {role === 'vendor' && <NavLink to = "/dashboard" className = "link btn">
                    Dashboard
                </NavLink>}
                {role === 'admin' && <NavLink to = "/admin" className = "link btn">
                    Admin
                </NavLink>}
                {role === 'student' && <NavLink to = "/become-vendor" className = "link btn">
                    Sell Food
                </NavLink>}

                {user ? (
                    <NavLink to = "/profile" end className = "user-name link btn">
                        Hi, {user.displayName || user.email}!
                    </NavLink>
                ) : (<NavLink to = "/login" className = "link btn">Log in</NavLink>)}
            </nav>
        </header>
    )
}

export default Header