import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CreateUser from './pages/CreateUser'
import EditUser from './pages/EditUser'

export default function App() {
  const [mode, setMode] = useState('list') 
  const [editingUser, setEditingUser] = useState(null)
  const [createdItem, setCreatedItem] = useState(null)

  const handleCreateClick = () => {
    setMode('create')
  }

  const handleCreated = (item) => {
    setCreatedItem(item)
    setMode('list')
  }

  const handleEdit = (user) => {
    setEditingUser(user)
    setMode('edit')
  }

  const handleUpdated = (u) => {
    setEditingUser(null)
    setMode('list')
    setCreatedItem({ _update: Date.now(), user: u })
  }

  return (
    <div className="container">
      <Navbar onCreate={handleCreateClick} />
      <div className="mb-4">
        {mode === 'create' && <CreateUser onCreated={handleCreated} onCancel={()=>setMode('list')} />}
        {mode === 'edit' && editingUser && <EditUser user={editingUser} onUpdated={handleUpdated} onCancel={()=>setMode('list')} />}
      </div>
      <Home onEdit={handleEdit}  createdSignal={createdItem} />
    </div>
  )
}
