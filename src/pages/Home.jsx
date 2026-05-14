import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  return (
    <main className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 className={styles.title}>SkillPath <span className={styles.highlight}>BY</span></h1>
        <p className={styles.subtitle}>Твой персональный гид в мир IT технологий Республики Беларусь.</p>
        <div className={styles.actions}>
          <Link to="/quiz" className={styles.btnPrimary}>Найти свою профессию</Link>
          <Link to="/academy" className={styles.btnSecondary}>Начать учиться</Link>
        </div>
      </section>

      {/* Patriotic / IT in Belarus Block */}
      <section className={styles.bySection}>
        <h2 className={styles.sectionTitle}>IT-Беларусь: Нам есть чем гордиться</h2>
        <div className={styles.features}>
          <div className={styles.featureCard}>
            <h3>ПВТ</h3>
            <p>Парк Высоких Технологий — более 1000 компаний-резидентов и льготный режим для разработчиков.</p>
          </div>
          <div className={styles.featureCard}>
            <h3>Мировые продукты</h3>
            <p>Viber, World of Tanks (Wargaming), Flo и SayGames — созданы или имеют офисы разработки в Беларуси.</p>
          </div>
          <div className={styles.featureCard}>
            <h3>Образование</h3>
            <p>БГУИР и БГУ входят в число лучших вузов мира по подготовке программистов.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;