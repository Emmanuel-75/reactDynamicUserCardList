import { useState } from "react"
import UserCard from "./components/UserCard"

function App() {

  const [users, setUsers] = useState([
    { id: 1, name: "Zara Okonkwo", email: "zara@email.com", role: "Admin" },
    { id: 2, name: "Aisha Bello", email: "aisha@email.com", role: "Designer" },
    { id: 3, name: "Tunde Adeyemi", email: "tunde@email.com", role: "Product Manager" },
    { id: 4, name: "Fatima Usman", email: "fatima.usman@email.com", role: "UI Engineer" },
    { id: 5, name: "Emeka Nwoye", email: "emeka.nwoye@email.com", role: "Backend Developer" },
    { id: 6, name: "Zainab Musa", email: "zainab.musa@email.com", role: "Data Analyst" },
  ])

  function removeUser(id) {
    setUsers(users.filter(user => user.id !== id))
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-r from-teal-600 to-cyan-600">

      <h1 className="text-4xl font-bold text-center mb-8 underline">
        User Card List
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {users.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onRemove={removeUser}
          />
        ))}

      </div>

    </div>
  )
}

export default App