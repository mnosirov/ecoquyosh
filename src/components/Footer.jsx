import { Link } from 'react-router-dom';
import { Sun, Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo-link">
              <Sun className="logo-icon white-icon" size={32} />
              <span className="logo-text white-text">EcoQuyosh</span>
            </Link>
            <p className="footer-desc">
              O'zbekistonda sifatli quyosh panellari va uzluksiz energiya tizimlarini joriy etuvchi yetakchi kompaniya.
            </p>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Sahifalar</h4>
            <ul>
              <li><Link to="/">Bosh sahifa</Link></li>
              <li><Link to="/products">Mahsulotlar</Link></li>
              <li><Link to="/calculator">Kalkulyator</Link></li>
              <li><Link to="/contact">Aloqa</Link></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4 className="footer-title">Bog'lanish</h4>
            <ul>
              <li><Phone size={18} /> +998 90 123 45 67</li>
              <li><Mail size={18} /> info@ecoquyosh.uz</li>
              <li><MapPin size={18} /> Toshkent sh., Chilonzor tumani, 12-mavze</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} EcoQuyosh. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
