import { Link, Outlet } from "react-router-dom"

function AdminLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>

      {/* SIDEBAR */}
      <div style={{
        width: "240px",
        background: "#0d0d0d",
        color: "#fff",
        padding: "20px"
      }}>

        <h2 style={{ marginBottom: "30px", color: "red" }}>
          NEWS ADMIN
        </h2>

        <nav>

          <Link to="/admin"
            style={{ display: "block", padding: "10px", color: "#fff", textDecoration: "none" }}>
            📊 Dashboard
          </Link>

          <Link to="/admin/add"
            style={{ display: "block", padding: "10px", color: "#fff", textDecoration: "none" }}>
            ➕ Add News
          </Link>

          <Link to="/admin/manage"
            style={{ display: "block", padding: "10px", color: "#fff", textDecoration: "none" }}>
            📝 Manage News
          </Link>

        </nav>
      </div>

      {/* MAIN AREA */}
      <div style={{
        flex: 1,
        padding: "25px",
        background: "#f4f4f4"
      }}>
        <Outlet />
      </div>

    </div>
  )
}

export default AdminLayout