import { Link, useNavigate } from "react-router-dom"

function AdminDashboard() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem("admin")
    navigate("/admin")
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2"
        >
          Logout
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        <Link to="/admin/add-news" className="bg-white p-6 shadow rounded">
          Add News
        </Link>

        <Link to="/admin/manage-news" className="bg-white p-6 shadow rounded">
          Manage News
        </Link>

      </div>

    </div>
  )
}

export default AdminDashboard