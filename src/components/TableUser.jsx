import { UserRoundPen, Trash2 } from 'lucide-react'

function TableUser ({ users, onEdit, onDelete }) {
  return (
    <table style={{ width: '100%' }}>
      <thead>
        <tr>
          <th>id</th>
          <th>name</th>
          <th>email</th>
          <th>actions</th>
        </tr>
      </thead>
      <tbody>
        {/* Read */}
        {users.map(user => (
          <tr key={user.id}>
            <td>#{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>
              <button onClick={() => onEdit(user)}>
                <UserRoundPen style={{ width: 16 }} />
              </button>
              <button onClick={() => onDelete(user.id)} style={{ marginLeft: '0.75em' }}>
                <Trash2 style={{ width: 16 }} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
export default TableUser