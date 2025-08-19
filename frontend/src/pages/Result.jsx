import { useLocation } from 'react-router-dom'

export default function Result() {
  const { state } = useLocation()
  if (!state) return <div>No result</div>
  return (
    <div>
      <h1>Result</h1>
      <p>Score: {state.score} / {state.total}</p>
    </div>
  )
}
