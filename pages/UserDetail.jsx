import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getUsers } from '../services/api'

export default function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getUsers()
        const foundUser = response.data.find((item) => item.id === Number(id))
        setUser(foundUser || null)
      } catch (fetchError) {
        setError('Failed to load user details.')
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [id])

  if (loading) {
    return <div className="container py-5">Loading...</div>
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container py-5">
        <p>User not found.</p>
        <Link to="/" className="btn btn-primary mt-3">
          Back to Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <Link to="/" className="btn btn-outline-secondary btn-sm mb-4">
                Back
              </Link>

              <h2 className="mb-4">{user.name}</h2>

              <div className="mb-4">
                <h5>Contact</h5>
                <p className="mb-1"><strong>Email:</strong> {user.email}</p>
                <p className="mb-1"><strong>Phone:</strong> {user.phone}</p>
                <p className="mb-0"><strong>Website:</strong> {user.website}</p>
              </div>

              <div className="mb-4">
                <h5>Company</h5>
                <p className="mb-1"><strong>Name:</strong> {user.company.name}</p>
                <p className="mb-1"><strong>Catch Phrase:</strong> {user.company.catchPhrase}</p>
                <p className="mb-0"><strong>Business:</strong> {user.company.bs}</p>
              </div>

              <div>
                <h5>Address</h5>
                <p className="mb-1">
                  <strong>Street:</strong> {user.address.street}, {user.address.suite}
                </p>
                <p className="mb-1"><strong>City:</strong> {user.address.city}</p>
                <p className="mb-0"><strong>Zipcode:</strong> {user.address.zipcode}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
