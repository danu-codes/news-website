import { useEffect, useState } from "react"
import { API } from "../api"

import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import NewsCard from "../components/NewsCard"
import Sidebar from "../components/Sidebar"

function Home() {
  const [news, setNews] = useState([])

  useEffect(() => {
    API.get("/news").then(res => setNews(res.data))
  }, [])

  return (
    <div>

      <Navbar />

      <Hero news={news} />

      <div className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* MAIN NEWS */}
        <div className="lg:col-span-2 space-y-6">
          {news.map(item => (
            <NewsCard key={item._id} item={item} />
          ))}
        </div>

        {/* SIDEBAR */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

      </div>

    </div>
  )
}

export default Home