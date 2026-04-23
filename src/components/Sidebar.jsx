import React from 'react'

export default function Sidebar() {
  const items = ['Psychology', 'Books', 'Health', 'Technology']

  return (
    <div className="w-[20%] hidden md:block">
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h2 className="font-semibold mb-3">Spaces</h2>

        {items.map((item, i) => (
          <div
            key={i}
            className="px-2 py-2 rounded-lg hover:bg-gray-100 cursor-pointer text-gray-700"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}