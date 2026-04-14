import { Link, useLocation } from 'react-router-dom';
import { Sun } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  
  return (
    <header className="navbar glass-panel-light">
      <div className="container navbar-content">
        <Link to="/" className="logo-link">
          <Sun className="logo-icon" size={32} />
          <span className="logo-text">EcoQuyosh</span>
        </Link>
        
        <nav className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Bosh sahifa</Link>
          <Link to="/products" className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}>Mahsulotlar</Link>
          <Link to="/calculator" className={`nav-link ${location.pathname === '/calculator' ? 'active' : ''}`}>Kalkulyator</Link>
          <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Aloqa</Link>
        </nav>
        
        <div className="nav-actions">
          <a href="tel:+998901234567" className="btn btn-primary btn-small">Qo'ng'iroq qilish</a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
