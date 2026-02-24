// src/components/Layout/Header.js
import { Link } from 'react-router-dom';

const Header = () => (
  <nav style={{ padding: '10px', background: '#eee' }}>
    <Link style={{ marginRight: '10px' }} to="/">Home</Link>
    <Link style={{ marginRight: '10px' }} to="/about">Sobre</Link>
    <Link style={{ marginRight: '10px' }} to="/contact">Contato</Link>
    <Link to="/user/123">Meu Perfil</Link>
  </nav>
);

export default Header;