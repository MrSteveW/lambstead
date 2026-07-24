import { createBrowserRouter } from 'react-router'
import App from './App'
import Home from './pages/Home'
import Facilities from './pages/Facilities'
import Rates from './pages/Rates'
import Availability from './pages/Availability'
import Bookings from './pages/Bookings'
import Admin from './pages/Admin'


export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Home },
      {
  path: 'admin',
  Component: Admin,
  loader: async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/admin`)
    if (!res.ok) throw new Response('Failed to load users', { status: res.status })
    return res.json()
  },
},
      { path: 'facilities', Component: Facilities },
      { path: 'rates', Component: Rates },
      { path: 'availability', Component: Availability },
      { path: 'bookings', Component: Bookings },
    ],
  },
])