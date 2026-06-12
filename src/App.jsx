import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Article from "./pages/Article"
import Login from "./admin/Login"

import AdminLayout from "./admin/AdminLayout"
import AdminDashboard from "./admin/AdminDashboard"
import AddNews from "./admin/AddNews"
import ManageNews from "./admin/ManageNews"

import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  return (
    <Routes>

      {/* PUBLIC */}
      <Route path="/" element={<Home />} />
      <Route path="/news/:id" element={<Article />} />
      <Route path="/login" element={<Login />} />

      {/* ADMIN (PROTECTED GROUP) */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >

        {/* nested routes */}
        <Route index element={<AdminDashboard />} />
        <Route path="add" element={<AddNews />} />
        <Route path="manage" element={<ManageNews />} />

      </Route>

    </Routes>
  )
}

export default App