import React, { useState } from 'react'

export default function Login({ setShowLogin, setShowSignup }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSuggestion, setShowSuggestion] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    setError('')
    setShowSuggestion(false)

    try {
      const res = await fetch(
        `https://localhost:7064/api/Auth/login?email=${email}&password=${password}`,
        {
          method: "POST"
        }
      )

      if (res.status === 404) {
        setError("User not found")
        setShowSuggestion(true) // ✅ show signup suggestion
        return
      }

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Login failed")
      }

      console.log("Logged user:", data)

      // ✅ store user
      localStorage.setItem("user", JSON.stringify(data))

      // ✅ redirect
      window.location.href = "/feed"

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f1f2f2']">

      <div className="bg-white rounded-xl shadow-md w-[750px] flex overflow-hidden">

        {/* LEFT SIDE */}
        <div className="w-1/2 p-8 border-r">
          <h2 className="text-2xl font-bold mb-6">Login</h2>

          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-3 px-4 py-2 border rounded"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-3 px-4 py-2 border rounded"
          />

          {error && (
            <p className="text-red-500 text-sm mb-2">{error}</p>
          )}

          {showSuggestion && (
            <p className="text-sm text-gray-600 mb-3">
              Don’t have an account?{" "}
              <span
                className="text-blue-600 cursor-pointer underline"
                onClick={() => {
                  setShowLogin(false)
                  setShowSignup(true)
                }}
              >
                Sign up here
              </span>
            </p>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-4">
            New to Quora?
          </h2>

          <button
            onClick={() => {
              setShowLogin(false)
              setShowSignup(true)
            }}
            className="bg-red-600 text-white py-2 rounded font-semibold hover:bg-red-700"
          >
            Sign Up
          </button>

          <button
            onClick={() => {
              setShowLogin(false)
              setShowSignup(false)
            }}
            className="mt-6 text-sm text-gray-600 underline"
          >
            Back to Home
          </button>
        </div>

      </div>
    </div>
  )
}