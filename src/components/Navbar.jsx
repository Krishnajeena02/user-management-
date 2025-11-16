import React from 'react'

export default function Navbar({ onCreate }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-semibold">User Management</h1>
      <div>
        <button
          onClick={onCreate}
          className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded"
        >
          Create user
        </button>
      </div>
    </div>
  )
}
