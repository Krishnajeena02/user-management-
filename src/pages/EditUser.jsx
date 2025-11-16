import { useState } from 'react'

export default function EditUser({ user, onUpdated, onCancel }) {
  const [name, setName] = useState(user.name || '')
  const [email, setEmail] = useState(user.email || '')
  const [phone, setPhone] = useState(user.phone || '')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      

      onUpdated({ ...user, name: name.trim(), email: email.trim(), phone: phone.trim() })

    } catch (err) {
      alert('update failed')
    }
    setLoading(false)
  }

  return (
    <div className="card mb-4">
      <h3 className="font-semibold mb-2">Edit user</h3>
      <form onSubmit={submit} className="space-y-2">
        <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Full name" />
        <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Email" />
        <input value={phone} onChange={(e)=>setPhone(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Phone (optional)" />
        <div className="flex gap-2">
          <button className="bg-teal-500 text-white px-3 py-1 rounded" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
          <button type="button" onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  )
}
