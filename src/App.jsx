import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import RightSidebar from './components/RightSidebar'
import Login from './components/Login'
import Signup from './components/Signup'
import AddQuestionModal from './components/AddQuestion'
import Profile from "./components/Profile"

export default function App() {
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const [showAddQuestion, setShowAddQuestion] = useState(false)
  const [page, setPage] = useState("feed")

  return (
    <div className="bg-[#f1f2f2] min-h-screen">

      {/* NAVBAR */}
      <Navbar 
        setShowLogin={setShowLogin} 
        setShowAddQuestion={setShowAddQuestion}
        setPage={setPage}
      />

      {/* ✅ ADD QUESTION MODAL (FIXED) */}
      <AddQuestionModal
        isOpen={showAddQuestion}
        onClose={() => setShowAddQuestion(false)}
        onSuccess={() => window.location.reload()} // or refresh feed
      />

      {/* AUTH */}
      {showLogin ? (
        <Login 
          setShowLogin={setShowLogin} 
          setShowSignup={setShowSignup}
        />
      ) : showSignup ? (
        <Signup 
          setShowSignup={setShowSignup}
          setShowLogin={setShowLogin} 
        />
      ) : (
        <div className="flex max-w-6xl mx-auto mt-4 gap-4 px-2">

          <Sidebar setPage={setPage} />

          {/* ✅ PASS MODAL TRIGGER TO FEED */}
          {page === "feed" && (
            <Feed openModal={() => setShowAddQuestion(true)} />
          )}

          {page === "profile" && <Profile />}

          <RightSidebar />
        </div>
      )}
    </div>
  )
}