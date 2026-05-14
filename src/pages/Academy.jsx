import React, { useState, useEffect } from 'react';
import { ACADEMY_DATA } from '../data/content';
import styles from './Academy.module.css';

const Academy = () => {
  const [lang, setLang] = useState('js');
  const [lessonIdx, setLessonIdx] = useState(0);

  // localStorage: сохранение прогресса
  useEffect(() => {
    const saved = localStorage.getItem(`skillpath_progress_${lang}`);
    if (saved) setLessonIdx(parseInt(saved));
  }, [lang]);

  const changeLesson = (newIdx) => {
    setLessonIdx(newIdx);
    localStorage.setItem(`skillpath_progress_${lang}`, newIdx);
  };

  const currentCourse = ACADEMY_DATA[lang];
  const progress = ((lessonIdx + 1) / currentCourse.lessons.length) * 100;

  return (
    <div className={styles.academy}>
      <h1>Академия: Изучай основы бесплатно</h1>
      <div className={styles.langSelector}>
        {Object.keys(ACADEMY_DATA).map(k => (
          <button key={k} onClick={() => {setLang(k); setLessonIdx(0);}} className={lang === k ? styles.active : ''}>
            {ACADEMY_DATA[k].title}
          </button>
        ))}
      </div>

      <div className={styles.lessonCard}>
        <div className={styles.progressContainer}>
          <div className={styles.progressBar} style={{ width: `${progress}%` }}></div>
        </div>
        <h2>{currentCourse.lessons[lessonIdx].title}</h2>
        <p>{currentCourse.lessons[lessonIdx].content}</p>
        
        <div className={styles.nav}>
          <button disabled={lessonIdx === 0} onClick={() => changeLesson(lessonIdx - 1)}>Назад</button>
          <span>Урок {lessonIdx + 1} из {currentCourse.lessons.length}</span>
          <button 
            disabled={lessonIdx === currentCourse.lessons.length - 1} 
            onClick={() => changeLesson(lessonIdx + 1)}
          >
            Вперед
          </button>
        </div>
      </div>
    </div>
  );
};

export default Academy;