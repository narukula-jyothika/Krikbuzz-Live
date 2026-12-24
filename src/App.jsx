import { useState } from 'react'
import './App.css'

function App() {
  const [runs, setRuns] = useState(0)
  const [wickets, setWickets] = useState(0)
  const [balls, setBalls] = useState(0)
  const [updates, setUpdates] = useState([])
  const [commentary, setCommentary] = useState(
    'Welcome to Krikbuzz Live! The match is ready to begin.'
  )

  const addBall = (message, comment) => {
    setBalls(prev => prev + 1)
    setUpdates(prev => [message, ...prev])
    setCommentary(comment)
  }

  const addRuns = (value) => {
    setRuns(prev => prev + value)

    const messages = {
      0: 'Dot ball! Excellent bowling.',
      1: 'Quick single! Good running.',
      2: 'Two runs! Excellent running.',
      3: 'Three runs! Great teamwork.',
      4: 'FOUR! Beautiful boundary!',
      6: 'SIX! What a massive hit!'
    }

    addBall(`${value} runs`, messages[value])
  }

  const addWicket = () => {
    if (wickets < 10) {
      setWickets(prev => prev + 1)
      addBall('WICKET!', 'OUT! A big breakthrough!')
    }
  }

  // Reset Match Function
  const resetMatch = () => {
    setRuns(0)
    setWickets(0)
    setBalls(0)
    setUpdates([])
    setCommentary(
      'Welcome to Krikbuzz Live! The match is ready to begin.'
    )
  }

  const overs = `${Math.floor(balls / 6)}.${balls % 6}`

  return (
    <div className="app">
      <header className="header">
        <h1>🏏 Krikbuzz Live</h1>
        <p>Live Cricket. Live Excitement.</p>
      </header>

      <main>
        <h2>Live Match Centre</h2>

        <div className="score-card">
          <span className="live">🔴 LIVE</span>
          <h3>India 🇮🇳 vs Australia 🇦🇺</h3>
          <h1>{runs}/{wickets}</h1>
          <p>Overs: {overs}</p>
          <p>India is batting</p>
        </div>

        <h2>Update Match Score</h2>

        <div className="updates">
          <button onClick={() => addRuns(0)}>Dot Ball</button>
          <button onClick={() => addRuns(1)}>+1 Run</button>
          <button onClick={() => addRuns(2)}>+2 Runs</button>
          <button onClick={() => addRuns(3)}>+3 Runs</button>
          <button onClick={() => addRuns(4)}>+4 Runs</button>
          <button onClick={() => addRuns(6)}>+6 Runs</button>
          <button onClick={addWicket}>Wicket</button>
        </div>

        {/* Reset Match Button */}
        <button className="reset-btn" onClick={resetMatch}>
          🔄 Reset Match
        </button>

        <h2>Ball-by-Ball Updates</h2>

        <div className="updates">
          {updates.length === 0
            ? <p>No balls yet.</p>
            : updates.map((item, index) => (
                <p key={index}>🏏 {item}</p>
              ))
          }
        </div>

        <h2>🤖 AI Match Commentary</h2>

        <div className="updates">
          <p>🤖 {commentary}</p>
        </div>
      </main>
    </div>
  )
}

export default App