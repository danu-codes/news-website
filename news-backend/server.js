import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import path from "path"

import newsRoute from "./routes/news.js"
import authRoute from "./routes/auth.js"

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes (REGISTER FIRST)
app.use("/api/news", newsRoute)
app.use("/api/auth", authRoute)

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected")

    // START SERVER ONLY AFTER DB CONNECTS
    app.listen(5000, () => {
      console.log("Server running on port 5000")
    })
  })
  .catch(err => console.log(err))

app.use("/uploads", express.static("uploads"))

console.log("AUTH ROUTE LOADED")