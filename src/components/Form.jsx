import { useEffect, useState } from 'react'

function Form ({ onSubmit, user = null }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
    } else {
      setName('')
      setEmail('')
    }
  }, [user])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !email) {
      alert('Please fill in all fields')
      return
    }
    if (user) {
      onSubmit({ ...user, name, email }, user.id)
    } else {
      onSubmit({ name, email })
    }
    setName('')
    setEmail('')
  }

  return (
    <form className='form' onSubmit={handleSubmit}>
      <span>{user ? <b>Edit User</b> : <b>Add User</b>}</span>
      <div className='form__group'>
        <input
          className='input'
          type="text"
          placeholder='type your name'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className='form__group'>
        <input
          className='input'
          type="email"
          placeholder='type your email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <button type='submit' className='btn submit'>
        {user ? 'Save' : 'Send'}
      </button>
    </form>
  )
}
export default Form