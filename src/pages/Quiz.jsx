import React, { useState } from 'react';
import { QUIZ_QUESTIONS, BY_MARKET } from '../data/content';
import Roadmap from '../components/Roadmap';

const Quiz = () => {
  const [step, setStep] = useState(0);
  const [results, setResults] = useState({ frontend: 0, backend: 0, qa: 0 });
  const [finished, setFinished] = useState(false);

  const handleAnswer = (type) => {
    setResults({ ...results, [type]: results[type] + 1 });
    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    // Определяем профессию с макс. баллом
    const finalProf = Object.keys(results).reduce((a, b) => results[a] > results[b] ? a : b);
    const profData = BY_MARKET.find(p => p.name.toLowerCase().includes(finalProf));

    return (
      <div className="result-area">
        <h2>Твоя идеальная профессия: {profData?.name}</h2>
        <p>Рекомендуемые ВУЗы: {profData?.university}</p>
        <Roadmap steps={profData?.roadmap} />
      </div>
    );
  }

  return (
    <div className="quiz-card">
      <h3>Вопрос {step + 1} из {QUIZ_QUESTIONS.length}</h3>
      <p>{QUIZ_QUESTIONS[step].question}</p>
      <div className="options">
        {QUIZ_QUESTIONS[step].options.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(opt.type)}>{opt.text}</button>
        ))}
      </div>
    </div>
  );
};

export default Quiz;