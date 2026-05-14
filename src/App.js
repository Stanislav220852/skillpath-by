import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';


// Импорт страниц
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Academy from './pages/Academy';
import Catalog from './pages/Catalog';

// Импорт стилей
import './App.css';

// Компонент ScrollToTop (чтобы при переходе страница всегда была вверху)
const ScrollToTop = () => {
  window.scrollTo(0, 0);
  return null;
};

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <ScrollToTop />
        
        {/* ШАПКА САЙТА (Header) */}
        <header className="main-header">
          <div className="container header-content">
            <div className="logo">
              <NavLink to="/">SkillPath <span>BY</span></NavLink>
            </div>
            <nav>
              <ul className="nav-menu">
                <li>
                  <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>
                    Главная
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/quiz" className={({ isActive }) => isActive ? "active-link" : ""}>
                    Тест
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/catalog" className={({ isActive }) => isActive ? "active-link" : ""}>
                    Профессии в РБ
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/academy" className={({ isActive }) => isActive ? "active-link" : ""}>
                    Академия
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* ОСНОВНОЙ КОНТЕНТ */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/academy" element={<Academy />} />
          </Routes>
        </main>

        {/* ПОДВАЛ (Footer) */}
        <footer className="main-footer">
          <div className="container footer-grid">
            <div className="footer-info">
              <h3>SkillPath BY</h3>
              <p>Твой гид в мире белорусского IT.</p>
            </div>
            <div className="footer-links">
              <h4>Полезные ресурсы</h4>
              <ul>
                <li><a href="https://park.by/" target="_blank" rel="noreferrer">ПВТ (HTP)</a></li>
                <li><a href="https://www.bsuir.by/" target="_blank" rel="noreferrer">БГУИР</a></li>
                <li><a href="https://bsu.by/" target="_blank" rel="noreferrer">БГУ</a></li>
              </ul>
            </div>
            <div className="footer-copy">
              <p>© 2024 Проект разработан в рамках обучения. Минск, Беларусь.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;