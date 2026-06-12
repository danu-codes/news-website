import { useState } from "react"
import { API } from "../api"

function AddNews() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    content: ""
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    // 🔴 ERROR FIX #1: GET TOKEN CORRECTLY
    const token = localStorage.getItem("token")

    console.log("TOKEN:", token) // DEBUG (IMPORTANT)

    // 🔴 ERROR FIX #2: STOP IF TOKEN MISSING
    if (!token) {
      alert("No token found. Please login again.")
      return
    }

    try {
      await API.post("/news", form, {
        headers: {
          Authorization: `Bearer ${token}` // 🔴 MUST BE EXACT FORMAT
        }
      })

      alert("News added successfully")

      // reset form
      setForm({
        title: "",
        description: "",
        content: ""
      })

    } catch (err) {
      console.log(err)
      alert("Error adding news (check console)")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-6 space-y-4">

      <input
        className="w-full border p-3"
        placeholder="Title"
        value={form.title}
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        className="w-full border p-3"
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <textarea
        className="w-full border p-3 h-40"
        placeholder="Content"
        value={form.content}
        onChange={(e) =>
          setForm({ ...form, content: e.target.value })
        }
      />

      <button className="bg-black text-white px-6 py-2 w-full">
        Add News
      </button>

    </form>
  )
}

export default AddNews