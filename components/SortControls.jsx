export default function SortControls({ users, setFiltered }) {
  const sortByName = () => {
    const sortedUsers = [...users].sort((a, b) => a.name.localeCompare(b.name))
    setFiltered(sortedUsers)
  }

  const sortByCompany = () => {
    const sortedUsers = [...users].sort((a, b) =>
      a.company.name.localeCompare(b.company.name),
    )
    setFiltered(sortedUsers)
  }

  return (
    <div className="mb-3">
      <button className="btn btn-primary me-2" onClick={sortByName}>
        Sort by Name
      </button>
      <button className="btn btn-secondary" onClick={sortByCompany}>
        Sort by Company
      </button>
    </div>
  )
}
