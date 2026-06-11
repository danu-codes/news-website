import { Link } from "react-router-dom"

function NewsCard({ item }) {
  return (
    <div className="border-b pb-4">

      <Link to={`/news/${item._id}`}>
        <h3 className="text-lg font-semibold hover:text-red-600 cursor-pointer">
          {item.title}
        </h3>
      </Link>

      <p className="text-gray-600 text-sm mt-1">
        {item.description}
      </p>

    </div>
  )
}

export default NewsCard