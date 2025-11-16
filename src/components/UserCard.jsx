import React from 'react'

export default function UserCard({ user, onEdit, onDelete }) {
  return (
    <div className="card flex items-center justify-between mb-3">
      <div>
        <div className="font-semibold">{user.name}</div>
        <div className="text-sm text-slate-500">{user.email}</div>
        <div className="text-xs text-slate-400">{user.phone}</div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(user)}
          className="px-3 py-1 border rounded text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(user.id)}
          className="px-3 py-1 bg-red-500 text-white rounded text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
