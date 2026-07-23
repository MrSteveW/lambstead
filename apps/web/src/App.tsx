import { Outlet, Link } from 'react-router'

export default function App() {
  return (
    <div>
       <nav>
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>© 2026 Steeve</p>
      </footer>
    </div>
  )
}