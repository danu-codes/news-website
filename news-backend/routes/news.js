import express from "express"
import News from "../models/News.js"
import { upload } from "../upload.js"
import { verifyToken } from "../middleware/auth.js"

const router = express.Router()

// GET ALL
router.get("/", async (req, res) => {
  const news = await News.find()
  res.json(news)
})

// GET ONE
router.get("/:id", async (req, res) => {
  const news = await News.findById(req.params.id)
  res.json(news)
})

router.post("/", upload.single("image"), async (req, res) => {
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
})

router.post("/", verifyToken, upload.single("image"), async (req, res) => {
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
})

router.put("/:id", async (req, res) => {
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

router.delete("/:id", async (req, res) => {
  try {
    await News.findByIdAndDelete(req.params.id)
    res.json("News deleted successfully")
  } catch (err) {
    res.status(500).json(err)
  }
})



export default router