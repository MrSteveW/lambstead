import { Link } from 'react-router'

export default function NavAdmin() {
    return (
        <nav className="flex gap-4">
        <Link to="/admin">Admin</Link>
        <Link to="/admin/bookings">Admin Bookings</Link>
      </nav>
    )
}