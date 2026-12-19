import { useParams, Link } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export function VendorPage(){
    const { id } = useParams()
    const { vendor, menu, loading, error } = useVendor(id)

    if(loading) return <Loading />
    if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    
    // if vendor doesnt exist
    if(!vendor){
        return (
            <div>
                <h2>Vendor not found</h2>
                <p>Could not find a vendor with ID "{id}".</p>
                <Link to="/">Back to Vendors</Link>
            </div>
        )
    }

    // Each cart line must know its vendor, so orders can be split per vendor.
    const items = menu.map((item) => ({ ...item, vendorName: vendor.name, vendorOwnerUid: vendor.ownerUid ?? null }))

    return (
        <section>
            <Link to = "/" className = "link btn" style = {{ display: 'inline-flex', width: 'fit-content', textDecoration: 'none' }}>
                {"< Back"}
            </Link>
            <h2 className = "section-title">{vendor.name}'s Menu</h2>
            <p className = "muted">{vendor.location} · {vendor.openHours}</p>
            <MenuList items = {items} />
        </section>
    )
}