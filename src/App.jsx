import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [quiz, setQuiz] = useState([])
  const [index, setIndex] = useState(0)
  const [options, setOptions] = useState([])
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)

  useEffect(() => {
    getDataFromAPI()
  }, [])

  useEffect(() => {
    if (quiz.length) {
      shuffleOptions()
    }
  }, [quiz, index])

  function getDataFromAPI() {
    fetch('https://the-trivia-api.com/v2/questions')
      .then((res) => res.json())
      .then((data) => setQuiz(data))
      .catch((err) => console.log(err))
  }

  function shuffleOptions() {
    const answers = [
      ...quiz[index].incorrectAnswers,
      quiz[index].correctAnswer,
    ]
    setOptions(answers.sort(() => Math.random() - 0.5))
  }

  function checkAnswer(ans) {
    const correct = ans === quiz[index].correctAnswer
    if (correct) setScore((s) => s + 1)

    if (index < quiz.length - 1) {
      setIndex((i) => i + 1)
    } else {
      setShowResult(true)
    }
  }

  function restartQuiz() {
    setIndex(0)
    setScore(0)
    setShowResult(false)
    shuffleOptions()
  }

  if (!quiz.length) {
    return <div className="screen"><h1 className="loading">Loading…</h1></div>
  }

  return (
    <div className="screen">
      <div className="app-shell">
        <header className="topbar">
          <h1 className="brand">Quiz App</h1>
          {!showResult && <div className="meta">Score: {score}/{quiz.length}</div>}
        </header>

        {showResult ? (
          <main className="card result">
            <h2 className="question">Quiz Finished 🎉</h2>
            <p className="scoreline">Your score: <strong>{score}</strong> / {quiz.length}</p>
            <button className="btn restart" onClick={restartQuiz}>Restart</button>
          </main>
        ) : (
          <main className="card">
            <div className="question">{quiz[index].question.text}</div>

            <div className="options">
              {options.map((opt, i) => (
                <button
                  key={i}
                  className="option"
                  onClick={() => checkAnswer(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </main>
        )}
      </div>
    </div>
  )
}

export default App
