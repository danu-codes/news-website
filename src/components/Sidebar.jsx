function Sidebar() {
  return (
    <div className="space-y-6">

      <div>
        <h2 className="font-bold mb-2">Trending</h2>
        <ul className="text-sm space-y-2 text-gray-700">
          <li>AI changing the world</li>
          <li>Global market updates</li>
          <li>Tech innovations</li>
        </ul>
      </div>

      <div>
        <h2 className="font-bold mb-2">Categories</h2>
        <ul className="text-sm space-y-2 text-gray-700">
          <li>World</li>
          <li>Business</li>
          <li>Technology</li>
          <li>Sports</li>
        </ul>
      </div>

    </div>
  )
}

export default Sidebar