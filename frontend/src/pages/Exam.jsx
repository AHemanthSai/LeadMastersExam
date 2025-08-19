import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Exam() {
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [time, setTime] = useState(30 * 60)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    axios.get('http://localhost:4000/api/exam/questions', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setQuestions(res.data))
  }, [])

  useEffect(() => {
    const t = setInterval(() => setTime(p => p - 1), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (time <= 0) submit()
  }, [time])

  function choose(optionIndex) {
    setAnswers({ ...answers, [questions[index]._id]: optionIndex })
  }

  function next() {
    if (index < questions.length - 1) setIndex(index + 1)
  }

  function prev() {
    if (index > 0) setIndex(index - 1)
  }

  async function submit() {
    const token = localStorage.getItem('token')
    const formatted = Object.entries(answers).map(([id, ans]) => ({ id, answer: ans }))
    const res = await axios.post('http://localhost:4000/api/exam/submit', { answers: formatted }, { headers: { Authorization: `Bearer ${token}` } })
    navigate('/result', { state: res.data })
  }

  if (!questions.length) return <div>Loading...</div>

  return (
    <div>
      <div>Time left: {Math.floor(time/60)}:{time%60}</div>
      <h2>{questions[index].text}</h2>
      {questions[index].options.map((opt, i) => (
        <button key={i} onClick={() => choose(i)} style={{ background: answers[questions[index]._id] === i ? 'lightblue' : '' }}>{opt}</button>
      ))}
      <div>
        <button onClick={prev}>Previous</button>
        <button onClick={next}>Next</button>
        <button onClick={submit}>Submit</button>
      </div>
    </div>
  )
}
