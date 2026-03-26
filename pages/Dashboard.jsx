import { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import SortControls from '../components/SortControls'
import UserTable from '../components/UserTable'
import { getUsers } from '../services/api'

export default function Dashboard() {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getUsers()
        setUsers(response.data)
        setFilteredUsers(response.data)
      } catch (fetchError) {
        setError('Failed to load users.')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="mb-3">User Directory</h2>
              <p className="text-muted mb-4">
                Search users by name or email and sort them by name or company.
              </p>

              <SearchBar users={users} setFiltered={setFilteredUsers} />
              <SortControls users={filteredUsers} setFiltered={setFilteredUsers} />

              {loading && <p className="mb-0">Loading users...</p>}
              {error && <div className="alert alert-danger">{error}</div>}
              {!loading && !error && <UserTable users={filteredUsers} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
