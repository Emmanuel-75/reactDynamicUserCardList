import RoleBadge from "./RoleBadge"

function UserCard({ user, onRemove }) {

  const { id, name, email, role } = user

  return (
    <div className="bg-cyan-800 p-4 rounded-lg shadow-md transition transform hover:scale-105 flex flex-col gap-4">

      <h2 className="text-xl font-bold">
        {name}
      </h2>

      <p className="text-teal-100">
        {email}
      </p>

      <div className="flex gap-6">
        <RoleBadge role={role} />
        <button
          onClick={() => onRemove(id)}
          className="bg-red-500 text-white px-3 py-1 rounded-xl hover:bg-red-600 transition cursor-pointer font-bold hover:scale-105 active:scale-95"
        >
          Remove User
        </button>
      </div>

      
    </div>
  )

}

export default UserCard