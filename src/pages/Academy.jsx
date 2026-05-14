import React, { useState, useEffect } from 'react';
import { ACADEMY_DATA } from '../data/content';

const Academy = () => {
  const [selectedLang, setSelectedLang] = useState('js');
  const [currentStep, setCurrentStep] = useState(0);

  // Загрузка прогресса из localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`progress-${selectedLang}`);
    if (saved) setCurrentStep(Number(saved));
  }, [selectedLang]);

  const nextLesson = () => {
    const next = currentStep + 1;
    if (next < ACADEMY_DATA[selectedLang].lessons.length) {
      setCurrentStep(next);
      localStorage.setItem(`progress-${selectedLang}`, next);
    }
  };

  const currentLesson = ACADEMY_DATA[selectedLang].lessons[currentStep];
  const progress = ((currentStep + 1) / ACADEMY_DATA[selectedLang].lessons.length) * 100;

  return (
    <div className="academy-container">
      <nav className="lang-switcher">
        <button onClick={() => {setSelectedLang('js'); setCurrentStep(0)}}>JavaScript</button>
        <button onClick={() => {setSelectedLang('python'); setCurrentStep(0)}}>Python</button>
      </nav>

      <div className="lesson-card">
        <div className="progress-bar">
          <div className="progress-fill" style={{width: `${progress}%`}}></div>
        </div>
        <h2>{currentLesson.title}</h2>
        <p>{currentLesson.content}</p>
        <button onClick={nextLesson} className="btn-next">Следующий урок</button>
      </div>
    </div>
  );
};

export default Academy;