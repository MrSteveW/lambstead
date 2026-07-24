import { Outlet, Link, useLoaderData } from 'react-router'
import Nav from "./components/Nav"
import NavAdmin from "./components/NavAdmin"

interface RootData {
  isAdmin: boolean
}

export default function App() {
  const { isAdmin } = useLoaderData() as RootData

  return (
    <div>
       <Nav />
       {isAdmin && <NavAdmin />}
      <main>
        <Outlet />
      </main>

      <footer className="flex gap-4">
        <p>© 2026 Steeve</p><Link to="/login">Admin</Link>
      </footer>
    </div>
  )
}