import { Link } from 'react-router-dom';
import { ShieldCheck, BatteryCharging, Sun, Zap } from 'lucide-react';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text glass-panel-light">
            <h1 className="hero-title">Quyosh energiyasi bilan <span>tejang</span> va yashang</h1>
            <p className="hero-subtitle">
              O'zbekistonda xonadonlar va biznes uchun yuqori sifatli quyosh panellarini o'rnatish xizmati. Elektr muammosini unuting!
            </p>
            <div className="hero-actions">
              <Link to="/calculator" className="btn btn-primary">Hisoblash kalkulyatori</Link>
              <Link to="/contact" className="btn btn-outline" style={{color: 'var(--primary-color)', borderColor: 'var(--primary-color)'}}>Bepul maslahat</Link>
            </div>
          </div>
          <div className="hero-image">
            {/* abstract sun shapes */}
            <div className="sun-glow"></div>
            <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80" alt="Solar Panels" className="glass-panel" style={{width: '100%', borderRadius: '20px'}} />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title text-center">Nima uchun EcoQuyosh?</h2>
          <div className="grid-4 benefits-grid">
            <div className="benefit-card glass-panel">
              <ShieldCheck className="benefit-icon" size={40} />
              <h3>Kafolatlangan Sifat</h3>
              <p>Top Tier-1 ishlab chiqaruvchilaridan 25 yillik kafolatli panellar.</p>
            </div>
            <div className="benefit-card glass-panel">
              <Zap className="benefit-icon" size={40} />
              <h3>Tezkor O'rnatish</h3>
              <p>Mutaxassislarimiz tomonidan o'z vaqtida, sifatli ish bilan to'liq o'rnatib beramiz.</p>
            </div>
            <div className="benefit-card glass-panel">
              <Sun className="benefit-icon" size={40} />
              <h3>100% Ekologik Toza</h3>
              <p>Tabiatga zarar keltirmagan holda o'z elektr energiyangizni ishlab chiqaring.</p>
            </div>
            <div className="benefit-card glass-panel">
              <BatteryCharging className="benefit-icon" size={40} />
              <h3>Uzluksiz Energiya</h3>
              <p>Zamonaviy akkumulyatorlar orqali tunda va chiroq o'chganda ham elektr energiyasi bo'ladi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container flex-center">
          <div className="cta-box glass-panel-light">
            <h2>Hali ham o'ylanyapsizmi?</h2>
            <p>O'z xonadoningizga qancha quvvat kerakligini maxsus kalkulyator orqali bilib oling.</p>
            <Link to="/calculator" className="btn btn-primary" style={{marginTop: '20px'}}>Kalkulyatordan foydalanish</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
