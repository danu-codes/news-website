import { Routes, Route } from "react-router-dom"

import Admin from "./admin/Admin"
import AdminDashboard from "./admin/AdminDashboard"
import AdminLogin from "./admin/Login"
import ManageNews from "./admin/ManageNews"
import Login from "./admin/Login"
import Home from "./pages/Home"
import Article from "./pages/Article"

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news/:id" element={<Article />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}

export default App