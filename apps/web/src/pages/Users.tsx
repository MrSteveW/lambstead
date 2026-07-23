import { useLoaderData } from 'react-router'

interface User {
  userId: string
  name: string
  email: string
}

export default function Users() {
  const users = useLoaderData() as User[]

  return (
    <ul>
      {users.map((user) => (
        <li key={user.userId}>
          {user.name} — {user.email}
        </li>
      ))}
    </ul>
  )
}