import React from 'react'
import { Home, Bell, MessageSquare, Search } from 'lucide-react'

export default function Navbar({ setShowLogin, setShowAddQuestion, setPage }) {
  return (
    <div className="bg-white border-b sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-6xl mx-auto px-4 py-2">
        
        {/* Logo */}
        <h1 
          onClick={() => setPage("feed")}
          className="text-2xl font-bold text-red-600 cursor-pointer"
        >
          Quora
        </h1>

        {/* Icons */}
        <div className="flex items-center gap-6 text-gray-600">
          <Home onClick={() => setPage("feed")} className="cursor-pointer hover:text-red-500" />
          <MessageSquare className="cursor-pointer hover:text-red-500" />
          <Bell className="cursor-pointer hover:text-red-500" />
        </div>

        {/* Search */}
        <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full w-[400px]">
          <Search size={16} className="text-gray-500" />
          <input
            placeholder="Search Quora"
            className="bg-transparent outline-none px-2 w-full"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">

          <button
            onClick={() => setShowAddQuestion(true)}
            className="bg-red-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-red-700"
          >
            Add Question
          </button>

          <button
            onClick={() => setPage("profile")}
            className="text-gray-700 hover:text-black text-sm"
          >
            Profile
          </button>

          <button
            onClick={() => setShowLogin(true)}
            className="border border-red-600 text-red-600 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-red-50"
          >
            Login
          </button>

        </div>
      </div>
    </div>
  )
}