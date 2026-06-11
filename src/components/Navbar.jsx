function Navbar() {
  return (
    <nav className="sticky top-0 bg-white border-b shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">

        <h1 className="text-2xl font-bold tracking-tight">
          NewsPortal
        </h1>

        <div className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#">Home</a>
          <a href="#">World</a>
          <a href="#">Tech</a>
          <a href="#">Sports</a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar