import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { API } from "../api"

function Article() {
    const { id } = useParams()
    const [news, setNews] = useState(null)

    useEffect(() => {
        API.get(`/news/${id}`).then(res => setNews(res.data))
    }, [id])

    if (!news) {
        return (
            <div className="max-w-3xl mx-auto p-10">
                Loading article...
            </div>
        )
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">

            {/* CATEGORY / META */}
            <div className="text-sm text-gray-500 mb-3">
                World News • {new Date(news.createdAt).toDateString()}
            </div>

            {/* TITLE */}
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
                {news.title}
            </h1>

            {/* DESCRIPTION */}
            <p className="text-lg text-gray-700 mb-6 border-l-4 border-red-600 pl-4">
                {news.description}
            </p>

            {/* IMAGE (if you have it) */}
            {news.image && (
                <img
                    src={`http://localhost:5000/uploads/${news.image}`}
                    className="w-full h-80 object-cover rounded mb-6"
                />
            )}

            {/* ARTICLE BODY */}
            <div className="text-gray-800 leading-7 space-y-4 text-[17px]">

                <p>
                    {news.content ||
                        "This is a full article page. You can now expand this with real content from your admin panel."}
                </p>

            </div>

        </div>
    )
}

export default Article