import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMyVendor, setVendorOpen, updateVendorSpecial } from '../services/vendors.js'
import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import { Loading } from '../components/Status.jsx'

// to display the time
function toLocalInput(ts) {
    if (!ts) return ''
    const d = ts.toDate()
    const offset = d.getTimezoneOffset() * 60000
    return new Date(d.getTime() - offset).toISOString().slice(0, 16)
}

function DashboardPage() {
    const { user } = useAuth()
    const { data: vendor, loading } = useSubscription(subscribeToMyVendor, [user?.uid])
    const [endsAt, setEndsAt] = useState('')

    useEffect(() => {
        if (vendor?.specialEndsAt) {
            setEndsAt(toLocalInput(vendor.specialEndsAt))
        }
    }, [vendor?.specialEndsAt])
    
    if (loading) return <Loading />
    if (!vendor) return <p className="muted">You do not own a shop yet. <Link to="/become-vendor">Apply</Link>.</p>

    return (
        <section>
        <h2 className="section-title">{vendor.name} dashboard</h2>
        <label>
            <input type="checkbox" checked={vendor.isOpen} onChange={(e) => setVendorOpen(vendor.id, e.target.checked)} /> 
                Open now
        </label>
        {/*DailySpecial section*/}
        <label>
            <input
                type = "checkbox"
                checked = {Boolean(vendor.special)}
                onChange = {(e) => updateVendorSpecial(vendor.id, e.target.checked, endsAt)}
            />Daily special{' '}
        </label>
        {vendor.special && (
            <>
                <input
                    type = "datetime-local"
                    value = {endsAt}
                    onChange = {(e) => setEndsAt(e.target.value)}
                />{' '}
                <button
                    type = "button"
                    className = "btn_2 btn-small"
                    onClick = {() => updateVendorSpecial(vendor.id, true, endsAt)}
                    disabled = {!endsAt || endsAt === toLocalInput(vendor.specialEndsAt)}
                >Save
                </button>
            </>
        )}
        {/*--------------------*/}
        <VendorOrders ownerUid={user.uid} />
        <br/>
        <MenuManager vendorId={vendor.id} />
        </section>
    )
}

export default DashboardPage