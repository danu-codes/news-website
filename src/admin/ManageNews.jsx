import { useEffect, useState } from "react"
import { API } from "../api"

function ManageNews() {
  const [news, setNews] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    loadNews()
  }, [])

  const loadNews = async () => {
    const res = await API.get("/news")
    setNews(res.data)
  }

  const remove = async (id) => {
    await API.delete(`/news/${id}`)
    loadNews()
  }

  // 🔎 FULL SEARCH (TITLE + DESCRIPTION + CONTENT)
  const filteredNews = news.filter((item) =>
    (item.title || "").toLowerCase().includes(search.toLowerCase()) ||
    (item.description || "").toLowerCase().includes(search.toLowerCase()) ||
    (item.content || "").toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Manage News
      </h1>

      {/* SEARCH INPUT */}
      <input
        type="text"
        placeholder="Search title, description or content..."
        className="w-full md:w-1/2 border p-3 rounded mb-6 focus:outline-none focus:ring-2 focus:ring-black"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* NEWS LIST */}
      <div className="space-y-4">

        {filteredNews.length === 0 ? (
          <p className="text-gray-500">No matching articles found</p>
        ) : (
          filteredNews.map((n) => (
            <div
              key={n._id}
              className="bg-white shadow p-4 rounded flex justify-between items-start"
            >

              {/* CONTENT */}
              <div className="w-full">
                <h3 className="font-bold text-lg">
                  {n.title}
                </h3>

                <p className="text-gray-600 text-sm mt-1">
                  {n.description}
                </p>

                <p className="text-gray-400 text-xs mt-2 line-clamp-2">
                  {n.content}
                </p>
              </div>

              {/* ACTIONS */}
              <div className="flex flex-col gap-2 ml-4">

                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                  onClick={() => alert("Edit coming next")}
                >
                  Edit
                </button>

                <button
                  onClick={() => remove(n._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>
    </div>
  )
}

export default ManageNews