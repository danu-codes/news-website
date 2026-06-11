import { useState } from "react"
import { API } from "../../news-backend/api"

function AddNews() {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")

  const addNews = async () => {
    await API.post("/news", {
      title,
      description: desc
    })
    alert("News added")
  }

  return (
    <div>
      <input onChange={e => setTitle(e.target.value)} placeholder="title" />
      <textarea onChange={e => setDesc(e.target.value)} />
      <button onClick={addNews}>Add</button>
    </div>
  )
}

export default AddNews