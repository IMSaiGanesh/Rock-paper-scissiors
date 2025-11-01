import React from 'react';
import './Result.css';

const Result = ({ userChoice, computerChoice, result, score, isThinking }) => {
  const getChoiceEmoji = (choice) => {
    switch (choice) {
      case 'rock': return '✊';
      case 'paper': return '✋';
      case 'scissors': return '✌️';
      default: return '?';
    }
  };

  const getResultMessage = () => {
    if (isThinking) return 'Thinking... 🤔';
    
    switch (result) {
      case 'win': return 'You Win! 🎉';
      case 'lose': return 'You Lose! 😢';
      case 'draw': return "It's a Draw! 🤝";
      default: return 'Make your choice!';
    }
  };

  return (
    <div className="result-container">
      <div className="choices-display">
        <div className="choice-section">
          <div className="choice-label">You</div>
          <div className={`choice-emoji ${userChoice || 'empty'}`}>
            {userChoice ? getChoiceEmoji(userChoice) : '?'}
          </div>
        </div>
        
        <div className="vs">VS</div>
        
        <div className="choice-section">
          <div className="choice-label">Computer</div>
          <div className={`choice-emoji ${computerChoice || 'empty'} ${isThinking ? 'thinking' : ''}`}>
            {computerChoice ? getChoiceEmoji(computerChoice) : (isThinking ? '...' : '?')}
          </div>
        </div>
      </div>
      
      <div className={`result-message ${result}`}>
        {getResultMessage()}
      </div>
      
      {score && (
        <div className="score-board">
          <div className="score">
            <span>Wins: {score.wins}</span>
            <span>Losses: {score.losses}</span>
            <span>Draws: {score.draws}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Result;