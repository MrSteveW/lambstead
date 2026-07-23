import { useState } from 'react'
import { apiFetch } from '../lib/api'

export default function Home() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setError('')

    try {
      await apiFetch('/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      })
      setStatus('success')
      setName('')
      setEmail('')
    } catch {
      setStatus('error')
      setError('Failed to create user')
    }
  }

  return (
    <div>
      <div className="text-3xl font-bold underline">Home</div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 max-w-sm">
        <label className="flex flex-col gap-1">
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="border rounded px-2 py-1"
          />
        </label>

        <label className="flex flex-col gap-1">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border rounded px-2 py-1"
          />
        </label>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="border rounded px-3 py-1 bg-black text-white disabled:opacity-50"
        >
          {status === 'submitting' ? 'Saving…' : 'Add user'}
        </button>

        {status === 'success' && <p className="text-green-600">User created.</p>}
        {status === 'error' && <p className="text-red-600">{error}</p>}
      </form>
    </div>
  )
}
