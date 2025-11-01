import React, { useState, useEffect, useRef } from 'react';
import ChoiceButton from './ChoiceButton';
import Result from './Result';
import './Game.css';

const Game = () => {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ wins: 0, losses: 0, draws: 0 });
  const [gameHistory, setGameHistory] = useState([]);
  const [isThinking, setIsThinking] = useState(false);
  const [round, setRound] = useState(1);
  const [showTutorial, setShowTutorial] = useState(true);
  const [streak, setStreak] = useState(0);
  const [theme, setTheme] = useState('dark');
  const [showComputerChoice, setShowComputerChoice] = useState(false);
  const gameContainerRef = useRef(null);

  const choices = ['rock', 'paper', 'scissors'];

  useEffect(() => {
    document.body.className = '';
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  // Auto-reset after each round completion
  useEffect(() => {
    if (result && !isThinking && showComputerChoice) {
      const timer = setTimeout(() => {
        resetGame();
      }, 3000); // Auto reset after 3 seconds
      
      return () => clearTimeout(timer);
    }
  }, [result, isThinking, showComputerChoice]);

  const createConfetti = () => {
    if (!gameContainerRef.current) return;
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    for (let i = 0; i < 40; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4000);
    }
  };

  const getComputerChoice = () => choices[Math.floor(Math.random() * choices.length)];

  const determineWinner = (user, computer) => {
    if (user === computer) return 'draw';
    const rules = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
    return rules[user] === computer ? 'win' : 'lose';
  };

  const handleChoiceSelect = async (choice) => {
    if (isThinking || userChoice !== null) return;
    
    // Step 1: Show user choice immediately
    setUserChoice(choice);
    setIsThinking(true);
    setShowComputerChoice(false);
    if (showTutorial) setShowTutorial(false);

    // Step 2: Wait for computer thinking
    await new Promise(res => setTimeout(res, 1500));
    
    // Step 3: Reveal computer choice
    const computer = getComputerChoice();
    setComputerChoice(computer);
    setShowComputerChoice(true);

    // Step 4: Calculate and show result
    const gameResult = determineWinner(choice, computer);
    setResult(gameResult);

    // Step 5: Update score and streak
    setScore(prev => ({
      wins: gameResult === 'win' ? prev.wins + 1 : prev.wins,
      losses: gameResult === 'lose' ? prev.losses + 1 : prev.losses,
      draws: gameResult === 'draw' ? prev.draws + 1 : prev.draws,
    }));

    if (gameResult === 'win') {
      setStreak(s => s + 1);
      if (streak + 1 >= 3) createConfetti();
    } else if (gameResult === 'lose') {
      setStreak(0);
    }

    // Step 6: Update game history
    const record = {
      userChoice: choice,
      computerChoice: computer,
      result: gameResult,
      timestamp: new Date().toLocaleTimeString(),
      round,
    };
    setGameHistory(prev => [record, ...prev.slice(0, 9)]);
    setRound(r => r + 1);
    setIsThinking(false);
  };

  const resetGame = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult(null);
    setIsThinking(false);
    setShowComputerChoice(false);
  };

  const resetScore = () => {
    setScore({ wins: 0, losses: 0, draws: 0 });
    setGameHistory([]);
    setRound(1);
    setStreak(0);
    resetGame();
  };

  const getWinRate = () => {
    const total = score.wins + score.losses + score.draws;
    return total ? ((score.wins / total) * 100).toFixed(1) : 0;
  };

  return (
    <div className={`game-container theme-${theme}`} ref={gameContainerRef}>
      {/* Header */}
      <div className="game-header">
        <div className="header-left">
          <h1 className="game-title gradient-text">Rock Paper Scissors</h1>
          <div className="theme-selector">
            <label htmlFor="theme">Theme:</label>
            <select
              id="theme"
              className="theme-dropdown"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="neon">Neon</option>
            </select>
          </div>
        </div>

        <div className="game-stats">
          <div className="stat"><span className="stat-label">Round</span><span className="stat-value">{round}</span></div>
          <div className="stat"><span className="stat-label">Win Rate</span><span className="stat-value">{getWinRate()}%</span></div>
          {streak > 0 && (
            <div className="stat streak">
              <span className="stat-label">Streak</span>
              <span className="stat-value">🔥 {streak}</span>
            </div>
          )}
        </div>
      </div>

      {/* Tutorial */}
      {showTutorial && (
        <div className="tutorial-overlay">
          <div className="tutorial-content glass">
            <h2>Welcome to Rock Paper Scissors! 🎮</h2>
            <p>Choose your move and beat the computer!</p>
            <ul>
              <li>✊ Rock crushes ✌️ Scissors</li>
              <li>✋ Paper covers ✊ Rock</li>
              <li>✌️ Scissors cuts ✋ Paper</li>
            </ul>
            <div className="difficulty-info">
              <h4>How to Play:</h4>
              <p>• Click any choice to start the game</p>
              <p>• Computer will think and reveal its choice</p>
              <p>• Game auto-resets after each round</p>
              <p>• Track your stats and win streaks!</p>
            </div>
            <button className="tutorial-button" onClick={() => setShowTutorial(false)}>
              Let's Play!
            </button>
          </div>
        </div>
      )}

      {/* Main Game Section */}
      <div className="game-main">
        <Result
          userChoice={userChoice}
          computerChoice={computerChoice}
          result={result}
          score={score}
          isThinking={isThinking}
          showComputerChoice={showComputerChoice}
        />

        <div className="choices-section">
          <div className="section-header">
            <h2>
              {isThinking ? 'Computer is thinking...' : 
               result ? 'Next Round Starting...' : 
               'Choose Your Move'}
            </h2>
            <p>
              {isThinking ? 'Wait for the computer to choose...' : 
               result ? 'Game will reset automatically' : 
               'Make your selection to start the round'}
            </p>
          </div>

          <div className="choices-container">
            {choices.map(choice => (
              <ChoiceButton
                key={choice}
                choice={choice}
                onChoiceSelect={handleChoiceSelect}
                disabled={userChoice !== null || isThinking}
                isSelected={userChoice === choice}
              />
            ))}
          </div>

          {isThinking && (
            <div className="thinking-indicator">
              <div className="thinking-dots"><span></span><span></span><span></span></div>
              <p>Computer is making its choice...</p>
            </div>
          )}

          {result && !isThinking && (
            <div className="auto-reset-indicator">
              <p>Next round starting in 3 seconds...</p>
            </div>
          )}
        </div>
      </div>

      {/* Controls - Only Reset Score button remains */}
      <div className="controls-section">
        <div className="controls">
          <button className="control-button secondary" onClick={resetScore}>
            📊 Reset Score
          </button>
        </div>
      </div>

      {/* History */}
      {gameHistory.length > 0 && (
        <div className="game-history-section">
          <div className="section-header">
            <h3>Match History</h3>
            <p>Your recent games</p>
          </div>
          <div className="history-list">
            {gameHistory.map((g, i) => (
              <div key={i} className={`history-item ${g.result}`}>
                <div className="history-round">Round {g.round}</div>
                <div className="history-choices">
                  <span className="choice-you">You: {g.userChoice}</span>
                  <span className="vs">vs</span>
                  <span className="choice-computer">Comp: {g.computerChoice}</span>
                </div>
                <div className={`history-result ${g.result}`}>
                  {g.result === 'win' ? '🎉 Victory' : g.result === 'lose' ? '😞 Defeat' : '🤝 Draw'}
                </div>
                <div className="history-time">{g.timestamp}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Game;