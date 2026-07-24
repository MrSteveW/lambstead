import { Outlet, Link } from 'react-router'

export default function App() {
  return (
    <div>
       <nav className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/facilities">Facilities</Link>
        <Link to="/rates">Rates</Link>
        <Link to="/availability">Availability</Link>
        <Link to="/bookings">Bookings</Link>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="flex gap-4">
        <p>© 2026 Steeve</p><Link to="/admin">Admin</Link>
      </footer>
    </div>
  )
}