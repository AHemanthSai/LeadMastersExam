import express from "express"
import Question from "../models/Question.js"
import auth from "../middleware/auth.js"

const router = express.Router()

router.get("/questions", auth, async (req, res) => {
  const questions = await Question.aggregate([{ $sample: { size: 5 } }])
  res.json(questions)
})

router.post("/submit", auth, async (req, res) => {
  const { answers } = req.body
  const questions = await Question.find()
  let score = 0
  answers.forEach(a => {
    const q = questions.find(q => q._id.toString() === a.id)
    if (q && q.correctIndex === a.answer) score++
  })
  res.json({ score, total: questions.length })
})

export default router
