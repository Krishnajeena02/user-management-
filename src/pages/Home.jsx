import  { useEffect, useState } from 'react'
import { getUsers, deleteUser } from '../api'
import UserCard from '../components/UserCard'

export default function Home({ onEdit ,createdSignal  }) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch()
  }, [])

  const fetch = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await getUsers()
      setUsers(res.data.sort((a, b) => b.id - a.id))

    } catch (err) {
      setError('Failed to fetch users')
    }
    setLoading(false)
  }
 useEffect(() => {
    if (createdSignal && createdSignal._update === undefined) {
      setUsers((prev) => [...prev, createdSignal])
    }

    if (createdSignal && createdSignal._update) {
      const updatedUser = createdSignal.user
      setUsers(prev =>
        prev.map(u => (u.id === updatedUser.id ?updatedUser : u))
      )
    }
  }, [createdSignal])

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return
    try {
      await deleteUser(id)
      setUsers((prev) => prev.filter((u) => u.id !== id))
    } catch (err) {
      alert('delete failed')
    }
  }

  return (
    <div>
      {loading && <div className="mb-4">Loading...</div>}
      {error && <div className="text-red-500 mb-4">{error}</div>}

      <div>
        {users.length === 0 && !loading && <div>No users found</div>}
        {users.sort((a, b) => b.id - a.id).map((u) => (
          <UserCard key={u.id} user={u} onEdit={onEdit} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  )
}
