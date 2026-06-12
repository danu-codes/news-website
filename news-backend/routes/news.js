import express from "express"
import News from "../models/News.js"
import { upload } from "../upload.js"
import { verifyToken } from "../middleware/auth.js"

const router = express.Router()

// GET ALL (public)
router.get("/", async (req, res) => {
  const news = await News.find().sort({ createdAt: -1 })
  res.json(news)
})

// GET ONE (public)
router.get("/:id", async (req, res) => {
  const news = await News.findById(req.params.id)
  res.json(news)
})

/* =========================
   PROTECTED ROUTES (ADMIN)
========================= */

// CREATE NEWS (protected)
router.post(
  "/",
  verifyToken,
  upload.single("image"),
  async (req, res) => {
    try {
      const newNews = new News({
        title: req.body.title,
        description: req.body.description,
        content: req.body.content,
        image: req.file ? req.file.filename : null
      })

      await newNews.save()
      res.json(newNews)
    } catch (err) {
      res.status(500).json(err)
    }
  }
)

// UPDATE NEWS (protected)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const updated = await News.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updated)
  } catch (err) {
    res.status(500).json(err)
  }
})

// DELETE NEWS (protected)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    await News.findByIdAndDelete(req.params.id)
    res.json({ message: "Deleted successfully" })
  } catch (err) {
    res.status(500).json(err)
  }
})

export default router