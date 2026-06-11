import { useEffect, useState } from "react"
import { API } from "../api"

function Admin() {
  const [news, setNews] = useState([])
  const [editId, setEditId] = useState(null)

  const [form, setForm] = useState({
    title: "",
    description: "",
    content: ""
  })

  const fetchNews = async () => {
    const res = await API.get("/news")
    setNews(res.data)
  }

  useEffect(() => {
    fetchNews()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // CREATE OR UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (editId) {
      await API.put(`/news/${editId}`, form)
      setEditId(null)
    } else {
      await API.post("/news", form)
    }

    setForm({ title: "", description: "", content: "" })
    fetchNews()
  }

  // EDIT
  const handleEdit = (item) => {
    setForm({
      title: item.title,
      description: item.description,
      content: item.content
    })
    setEditId(item._id)
  }

  // DELETE
  const handleDelete = async (id) => {
    await API.delete(`/news/${id}`)
    fetchNews()
  }

  return (
    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">
        Admin Dashboard (CRUD)
      </h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-3 mb-10">

        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full border p-2"
        />

        <input
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border p-2"
        />

        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Content"
          className="w-full border p-2 h-32"
        />

        <button className="bg-black text-white px-4 py-2">
          {editId ? "Update News" : "Publish News"}
        </button>

      </form>

      {/* NEWS LIST */}
      <div className="space-y-4">

        {news.map(item => (
          <div key={item._id} className="border p-3 flex justify-between">

            <div>
              <h2 className="font-bold">{item.title}</h2>
              <p className="text-sm text-gray-600">
                {item.description}
              </p>
            </div>

            <div className="space-x-2">

              <button
                onClick={() => handleEdit(item)}
                className="bg-blue-500 text-white px-3 py-1"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item._id)}
                className="bg-red-500 text-white px-3 py-1"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Admin
