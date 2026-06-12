import express from "express"
const router = express.Router()

router.get("/test", (req, res) => {
  res.json("Auth route working")
})

router.post("/login", (req, res) => {
  console.log("LOGIN HIT")
  res.json({ ok: true })
})

export default router