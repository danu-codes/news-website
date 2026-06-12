import jwt from "jsonwebtoken"

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization

  console.log("AUTH HEADER:", authHeader) // DEBUG

  if (!authHeader) {
    return res.status(401).json("No token provided")
  }

  const token = authHeader.split(" ")[1]

  if (!token) {
    return res.status(401).json("Token missing")
  }

  jwt.verify(token, "secretkey", (err, user) => {
    if (err) {
      return res.status(403).json("Invalid token")
    }

    req.user = user
    next()
  })
}