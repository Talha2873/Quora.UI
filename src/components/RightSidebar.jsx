import React from 'react'

export default function RightSidebar() {
  return (
    <div className="w-[25%] hidden lg:block">
      
      {/* Ad */}
      <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
        <h3 className="text-sm font-semibold mb-2">Sponsored</h3>
        <div className="h-32 bg-gray-200 rounded-lg"></div>
      </div>

      {/* Questions */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-semibold mb-2">Related Questions</h3>
        <p className="text-sm text-gray-600 mb-2">Why is Quora so addictive?</p>
        <p className="text-sm text-gray-600 mb-2">How to build UI in React?</p>
        <p className="text-sm text-gray-600">Best frontend practices?</p>
      </div>
    </div>
  )
}