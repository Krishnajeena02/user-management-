import React, { useState } from 'react'
import { createUser } from '../api'

export default function CreateUser({ onCreated, onCancel }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return alert('Name and email required')
    setLoading(true)
    try {
      const res = await createUser({ name: name.trim(), email: email.trim(), phone: phone.trim() })
      const newUser = {
  ...res.data,
  id: Date.now() + Math.floor(Math.random() * 1000)

};
      onCreated(newUser) 
    } catch (err) {
      alert('create failed')
    }
    setLoading(false)
  }

  return (
    <div className="card mb-4">
      <h3 className="font-semibold mb-2">Create user</h3>
      <form onSubmit={submit} className="space-y-2">
        <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Full name" />
        <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Email" />
        <input value={phone} onChange={(e)=>setPhone(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Phone (optional)" />
        <div className="flex gap-2">
          <button className="bg-teal-500 text-white px-3 py-1 rounded" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create'}</button>
          <button type="button" onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  )
}
