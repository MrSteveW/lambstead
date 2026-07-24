import { createBrowserRouter, redirect } from 'react-router'
import App from './App'
import Home from './pages/Home'
import Facilities from './pages/Facilities'
import Rates from './pages/Rates'
import Availability from './pages/Availability'
import Bookings from './pages/Bookings'
import Admin from './pages/Admin'
import Login from './pages/Login'


export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    loader: async () => {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/admin/me`, {
        credentials: 'include',
      })
      return { isAdmin: res.ok }
    },
    children: [
      { index: true, Component: Home },
      {
  path: 'admin',
  Component: Admin,
  loader: async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/admin`, {
      credentials: 'include',
    })
    if (res.status === 401) throw redirect('/login')
    return res.json()
  },
  action: async () => {
    await fetch(`${import.meta.env.VITE_API_URL}/logout`, {
      method: 'POST',
      credentials: 'include',
    })
    return redirect('/login')
  },
},
      {
        path: 'login',
        Component: Login,
        action: async ({ request }) => {
          const formData = await request.formData()

          const res = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              username: formData.get('username'),
              password: formData.get('password'),
            }),
          })

          if (!res.ok) {
            const data = await res.json().catch(() => ({}))
            return { error: data.error ?? 'Login failed' }
          }

          return redirect('/admin')
        },
      },
      { path: 'facilities', Component: Facilities },
      { path: 'rates', Component: Rates },
      { path: 'availability', Component: Availability },
      { path: 'bookings', Component: Bookings },
    ],
  },
])