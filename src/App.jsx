import { useState } from 'react'
import Modal from './components/Modal'
import Form from './components/Form'
import TableUser from './components/TableUser'
import './App.css'

const initialValue = JSON.parse(window.localStorage.getItem('users')) || []

const generateId = (arr) => {
  let id = 1
  if (arr.length > 0) {
    id = arr[arr.length - 1].id + 1
  }
  return id
}

function App () {
  const [users, setUsers] = useState(initialValue)
  const [open, setOpen] = useState(false)
  const [userToEdit, setUserToEdit] = useState(null)

  const addOpenModal = () => {
    setUserToEdit(null)
    setOpen(true)
  }

  const closeModal = () => {
    setOpen(false)
  }

  // CRUD operations
  // Create
  const addUser = (user) => {
    const newUser = { ...user, id: generateId(users) }
    setUsers(prev => [...prev, newUser])
    window.localStorage.setItem('users', JSON.stringify([...users, newUser]))
    closeModal()
  }

  // Update
  const updateUser = (updatedUser, id) => {
    setUsers(prev => prev.map((u) => {
      if (u.id === id) {
        return { ...u, ...updatedUser }
      } else {
        return u
      }
    }))
    closeModal()
  }

  const isEditing = (user) => {
    setUserToEdit(user)
    setOpen(true)
  }

  // Delete
  const deleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id))
  }

  const removeLocalStorage = () => {
    window.localStorage.removeItem('users')
    setUsers([])
  }

  return (
    <>
      <header className='header'>
        <h2 className='header__title'>
          <Emoji label='users' symbol='🧔🏻' /> Users
        </h2>
        <button className='btn' onClick={addOpenModal}>
          Add new user
        </button>
      </header>

      <Modal
        isOpen={open}
        closeModal={closeModal}>
        <Form onSubmit={userToEdit ? updateUser : addUser} user={userToEdit} />
      </Modal>

      <main>
        <TableUser
          users={users}
          onEdit={isEditing}
          onDelete={deleteUser}
        />
      </main>

      <button onClick={removeLocalStorage}>
        Restore localStorage
      </button>
    </>
  )
}

export default App

function Emoji ({ symbol, label }) {
  return (
    <span role='img' aria-label={label} style={{ margin: '0 0.5em' }}>
      {symbol}
    </span>
  )
}