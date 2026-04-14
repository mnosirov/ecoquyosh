import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  return (
    <div className="contact-page animate-fade-in section mt-padding">
      <div className="container">
        <h1 className="section-title text-center">Biz bilan bog'lanish</h1>
        
        <div className="contact-wrapper">
          <div className="contact-info glass-panel">
            <h2>Aloqa ma'lumotlari</h2>
            <p className="contact-desc">
              Savollaringiz bormi yoki buyurtma bermoqchimisiz? Biz bilan istalgan usulda bog'laning.
            </p>
            
            <div className="info-list">
              <div className="info-item">
                <div className="info-icon"><Phone size={24} /></div>
                <div className="info-text">
                  <h4>Telefon</h4>
                  <p>+998 90 123 45 67</p>
                  <p>+998 71 234 56 78</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><Mail size={24} /></div>
                <div className="info-text">
                  <h4>Elektron pochta</h4>
                  <p>info@ecoquyosh.uz</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><MapPin size={24} /></div>
                <div className="info-text">
                  <h4>Manzil</h4>
                  <p>Toshkent sh., Chilonzor tumani,</p>
                  <p>12-mavze, 45-uy</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><Clock size={24} /></div>
                <div className="info-text">
                  <h4>Ish vaqti</h4>
                  <p>Dushanba - Shanba</p>
                  <p>09:00 - 18:00</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-section glass-panel">
            <h2>Xabar yuborish</h2>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>F.I.SH</label>
                <input type="text" className="form-input" placeholder="Ismingiz va familiyangiz" required />
              </div>
              
              <div className="form-group">
                <label>Telefon raqamingiz</label>
                <input type="tel" className="form-input" placeholder="+998 90 123 45 67" required />
              </div>
              
              <div className="form-group">
                <label>Xabaringiz</label>
                <textarea className="form-input form-textarea" placeholder="Qanday savolingiz bor?" rows="4" required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary w-100">
                Yuborish <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
