import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-ink to-slate-700 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <img src="/bridges-logo.png" alt="Bridges of Hope Bulacan logo" className="mx-auto h-24 object-contain" />
        <h1 className="mt-4 text-center text-2xl font-bold text-ink">
          Pul<span className="text-brand-dark">Sense</span>
        </h1>
        <p className="text-center text-sm text-slate-600">Vital signs and stress monitoring</p>

        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault()
            // Temporary: real sign-in with Firebase comes later
            navigate('/dashboard')
          }}
        >
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nurse@example.com"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-brand-dark focus:ring-2 focus:ring-brand/30"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-brand-dark focus:ring-2 focus:ring-brand/30"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-brand-dark py-2.5 font-semibold text-white transition hover:bg-orange-800"
          >
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-600">For authorized nurses and staff only.</p>

        <p className="mt-3 text-center text-sm">
          <Link to="/" className="font-semibold text-brand-dark underline">
            ← Back to the PulSense page
          </Link>
        </p>
      </div>
    </div>
  )
}