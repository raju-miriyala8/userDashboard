export default function SearchBar({ users, setFiltered }) {
  const handleSearch = (event) => {
    const value = event.target.value.toLowerCase()

    const filteredUsers = users.filter(
      (user) =>
        user.name.toLowerCase().includes(value) ||
        user.email.toLowerCase().includes(value),
    )

    setFiltered(filteredUsers)
  }

  return (
    <input
      type="text"
      className="form-control mb-3"
      placeholder="Search by name or email"
      onChange={handleSearch}
    />
  )
}
