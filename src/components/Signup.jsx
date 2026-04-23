import React, { useState } from 'react'

export default function Signup({ setShowSignup, setShowLogin }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSignup = async () => {
    setLoading(true)
    setError('')

    try {
      const res = await fetch("https://localhost:7064/api/Auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          name,
          username: email, // ✅ fix (use email as username)
          avatar: "https://i.pravatar.cc/150",
          phoneNumber // optional
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Signup failed')
      }

      alert('Signup successful!')

      // ✅ go to login after signup
      setShowSignup(false)
      setShowLogin(true)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f1f2f2]">
      
      <div className="bg-white rounded-xl shadow-md w-[750px] flex overflow-hidden">
        
        {/* LEFT SIDE */}
        <div className="w-1/2 p-8 border-r">
          <h2 className="text-2xl font-bold mb-6">Sign Up</h2>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mb-3 px-4 py-2 border rounded"
          />

          <input
            type="email"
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

          <input
            type="text"
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full mb-3 px-4 py-2 border rounded"
          />

          {error && (
            <p className="text-red-500 text-sm mb-2">{error}</p>
          )}

          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full bg-red-600 text-white py-2 rounded font-semibold hover:bg-red-700"
          >
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-4">
            Already have an account?
          </h2>

          <button
            onClick={() => {
              setShowSignup(false)
              setShowLogin(true)
            }}
            className="bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700"
          >
            Login
          </button>

          <p className="text-xs text-gray-500 mt-4">
            By continuing you agree to Quora's Terms and Privacy Policy.
          </p>
        </div>

      </div>
    </div>
  )
}