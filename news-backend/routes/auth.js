import express from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/User.js"

const router = express.Router()

// REGISTER ADMIN (run once)
router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10)

  const user = new User({
    username: req.body.username,
    password: hashed
  })

  await user.save()
  res.json("Admin created")
})

// LOGIN
router.post("/login", async (req, res) => {
  const user = await User.findOne({ username: req.body.username })

  if (!user) return res.status(404).json("User not found")

  const isMatch = await bcrypt.compare(req.body.password, user.password)

  if (!isMatch) return res.status(401).json("Wrong password")

  const token = jwt.sign(
    { id: user._id, role: user.role },
    "secretkey",
    { expiresIn: "1d" }
  )

  res.json({ token })
})

export default router