import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <h1>Проложи свой путь в IT Беларуси с SkillPath BY</h1>
        <p>От профориентации до первого кода — всё в одном месте.</p>
        <Link to="/quiz" className="btn-main">Пройти тест</Link>
      </section>

      {/* Patriotic Block */}
      <section className="patriotic-section">
        <h2>IT-сектор Республики Беларусь</h2>
        <div className="grid">
          <div className="info-card">
            <h3>Парк Высоких Технологий (ПВТ)</h3>
            <p>Уникальный налоговый режим, объединяющий более 1000 компаний.</p>
          </div>
          <div className="info-card">
            <h3>Сделано в РБ</h3>
            <p>Viber, World of Tanks, MSQRD — продукты, покорившие мир.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;