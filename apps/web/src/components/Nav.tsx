import { Link } from 'react-router'

export default function NavAdmin() {
    return (
        <nav className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/facilities">Facilities</Link>
        <Link to="/rates">Rates</Link>
        <Link to="/availability">Availability</Link>
        <Link to="/bookings">Bookings</Link>
      </nav>
    )
}