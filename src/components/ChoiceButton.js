import React from 'react';
import './ChoiceButton.css';

const ChoiceButton = ({ choice, onChoiceSelect, disabled }) => {
  const getEmoji = () => {
    switch (choice) {
      case 'rock': return '✊';
      case 'paper': return '✋';
      case 'scissors': return '✌️';
      default: return '';
    }
  };

  const getLabel = () => {
    return choice.charAt(0).toUpperCase() + choice.slice(1);
  };

  return (
    <button
      className={`choice-button ${choice}`}
      onClick={() => onChoiceSelect(choice)}
      disabled={disabled}
    >
      <span className="emoji">{getEmoji()}</span>
      <span className="label">{getLabel()}</span>
    </button>
  );
};

export default ChoiceButton;