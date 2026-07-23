import { createBrowserRouter } from 'react-router'
import App from './App'
import Home from './pages/Home'
import Users from './pages/Users'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Home },
      {
  path: 'users',
  Component: Users,
  loader: async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/users`)
    if (!res.ok) throw new Response('Failed to load users', { status: res.status })
    return res.json()
  },
},
    ],
  },
])