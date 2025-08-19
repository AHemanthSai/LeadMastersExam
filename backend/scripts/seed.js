import mongoose from "mongoose"
import dotenv from "dotenv"
import Question from "../src/models/Question.js"

dotenv.config()

await mongoose.connect(process.env.MONGO_URI)

await Question.deleteMany({})
await Question.insertMany([
  { text: "Capital of France?", options: ["Paris","Berlin","Rome","Madrid"], correctIndex: 0 },
  { text: "2 + 2 = ?", options: ["3","4","5","6"], correctIndex: 1 },
  { text: "Color of sky?", options: ["Blue","Green","Red","Yellow"], correctIndex: 0 },
  { text: "Largest planet?", options: ["Earth","Mars","Jupiter","Saturn"], correctIndex: 2 },
  { text: "HTML stands for?", options: ["HyperText","HighText","MarkLang","None"], correctIndex: 0 }
])

console.log("Seeded questions")
process.exit()
