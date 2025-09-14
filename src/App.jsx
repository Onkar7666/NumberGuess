import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [randomNumber] = useState(Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);

  const handleGuess = () => {
    const num = parseInt(guess);
    if (isNaN(num)) {
      setMessage("❌ Please enter a valid number!");
      return;
    }

    setAttempts(attempts + 1);

    if (num === randomNumber) {
      setMessage(`🎉 Correct! The number was ${randomNumber}. Attempts: ${attempts + 1}`);
    } else if (num < randomNumber) {
      setMessage("🔼 Too low! Try again.");
    } else {
      setMessage("🔽 Too high! Try again.");
    }
  };

  return (
    <div className="container text-center mt-5">
      <h2>🎲 Number Guessing Game</h2>
      <p className="text-muted">Guess a number between 1 and 100</p>

      <div className="card shadow p-4 mx-auto" style={{ maxWidth: 400 }}>
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Enter your guess"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
        />
        <button className="btn btn-primary w-100 mb-3" onClick={handleGuess}>
          Submit Guess
        </button>
        <p className="fw-bold">{message}</p>
        <p className="text-muted">Attempts: {attempts}</p>
      </div>
    </div>
  );
}

export default App;
