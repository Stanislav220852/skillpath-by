import React, { useState } from 'react';
import { QUIZ_QUESTIONS, PROFESSION_ROADMAPS } from '../data/content';
import styles from './Quiz.module.css';

const Quiz = () => {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ frontend: 0, backend: 0, qa: 0, mobile: 0, data: 0 });
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (type) => {
    setScores({ ...scores, [type]: scores[type] + 1 });
    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const resultType = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    const resultData = PROFESSION_ROADMAPS[resultType] || PROFESSION_ROADMAPS['frontend'];

    return (
      <div className={styles.resultContainer}>
        <h2>Твой результат: {resultData.title}</h2>
        <p className={styles.desc}>{resultData.desc}</p>
        <div className={styles.roadmap}>
          <h3>Твой план обучения (Roadmap):</h3>
          <ul>
            {resultData.steps.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
        <div className={styles.uni}>
          <strong>Где учиться в РБ:</strong> {resultData.uni}
        </div>
        <button onClick={() => window.location.reload()} className={styles.retryBtn}>Пройти заново</button>
      </div>
    );
  }

  return (
    <section className={styles.quizBox}>
      <div className={styles.progress}>Вопрос {step + 1} из {QUIZ_QUESTIONS.length}</div>
      <h2 className={styles.question}>{QUIZ_QUESTIONS[step].q}</h2>
      <div className={styles.options}>
        {QUIZ_QUESTIONS[step].options.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(opt.type)} className={styles.optBtn}>
            {opt.t}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Quiz;