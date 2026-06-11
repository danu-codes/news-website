import { useEffect, useState } from "react"
import { API } from "../../news-backend/api"

function ManageNews() {
  const [news, setNews] = useState([])

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    const res = await API.get("/news")
    setNews(res.data)
  }

  const remove = async (id) => {
    await API.delete(`/news/${id}`)
    load()
  }

  return (
    <div>
      {news.map(n => (
        <div key={n._id}>
          <h3>{n.title}</h3>
          <button onClick={() => remove(n._id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default ManageNews