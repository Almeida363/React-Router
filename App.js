import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';

// Lazy Loading das páginas
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const UserProfile = lazy(() => import('./pages/UserProfile'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  return (
    <Router>
      <Header /> {/* O Header aparece em todas as rotas */}
      
      <Suspense fallback={<div>Carregando página...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          
          {/* Rota com Parâmetro de URL */}
          <Route path="/user/:id" element={<UserProfile />} />
          
          {/* Tratamento de Rota Inválida (404) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      
      <footer style={{ marginTop: '20px' }}>© 2026 - Meu Site React</footer>
    </Router>
  );
}

export default App;