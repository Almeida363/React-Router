// src/pages/NotFound.js
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h1>404 - Página Não Encontrada</h1>
    <p>Ops! O caminho que você tentou acessar não existe.</p>
    <Link to="/">Voltar para a Home</Link>
  </div>
);

export default NotFound;