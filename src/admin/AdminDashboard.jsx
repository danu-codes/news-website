import { useEffect, useState } from "react"
import { API } from "../api"
import { Link, useNavigate } from "react-router-dom"

function AdminDashboard() {
  const [news, setNews] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    loadNews()
  }, [])

  const loadNews = async () => {
    const res = await API.get("/news")
    setNews(res.data)
  }

  const logout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  const totalNews = news.length
  const latestNews = news[0] // because backend should sort newest first

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* STATS CARDS */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">

        {/* TOTAL NEWS */}
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h2 className="text-gray-500">Total News</h2>
          <p className="text-4xl font-bold text-black mt-2">
            {totalNews}
          </p>
        </div>

        {/* LATEST NEWS */}
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h2 className="text-gray-500 mb-2">Latest Article</h2>

          {latestNews ? (
            <>
              <h3 className="text-xl font-semibold">
                {latestNews.title}
              </h3>

              <p className="text-gray-600 mt-2 line-clamp-2">
                {latestNews.description}
              </p>

              <Link
                to={`/news/${latestNews._id}`}
                className="text-blue-500 mt-3 inline-block"
              >
                View Article →
              </Link>
            </>
          ) : (
            <p>No news available</p>
          )}
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div className="grid md:grid-cols-2 gap-6">

        <Link
          to="/admin/add"
          className="bg-white p-6 rounded shadow hover:shadow-lg transition"
        >
          ➕ Add News
        </Link>

        <Link
          to="/admin/manage"
          className="bg-white p-6 rounded shadow hover:shadow-lg transition"
        >
          📝 Manage News
        </Link>

      </div>

    </div>
  )
}

export default AdminDashboard