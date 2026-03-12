function RoleBadge({ role }) {

  if (role === "Admin") {
    return (
      <span className="px-2 py-1 text-sm bg-red-500 text-white rounded-lg uppercase font-bold">
        Admin
      </span>
    )
  }

  return (
    <span className="px-2 py-1 text-sm bg-blue-500 text-white rounded-lg uppercase font-bold">
      {role}
    </span>
  )
}

export default RoleBadge