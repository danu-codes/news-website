import { useState } from "react"
import { API } from "../api"

function Login() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  })

  const handleLogin = async (e) => {
    e.preventDefault()

    const res = await API.post("/auth/login", form)

    localStorage.setItem("token", res.data.token)

    alert("Login successful!")
    window.location.href = "/admin"
  }

  return (
    <div className="max-w-md mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">
        Admin Login
      </h1>

      <form onSubmit={handleLogin} className="space-y-4">

        <input
          placeholder="Username"
          className="w-full border p-3"
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="bg-black text-white px-6 py-2 w-full">
          Login
        </button>

      </form>

    </div>
  )
}

export default Login