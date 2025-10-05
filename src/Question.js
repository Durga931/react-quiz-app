import React from 'react';

function Question({ question, onAnswer, currentIndex, totalQuestions }) {
  return (
    <div className="question">
      <h2>Question {currentIndex} of {totalQuestions}</h2>
      <p>{question.question}</p>
      <div className="options">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(option)}
            className="option-button"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Question;
