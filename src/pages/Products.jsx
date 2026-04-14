import { Shield, Zap, TrendingUp } from 'lucide-react';
import './Products.css';

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Longi Solar 550W",
      type: "Monokristall Panel",
      price: "1 200 000 so'm",
      image: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?w=500&q=80",
      features: ["25 yil kafolat", "21% samaradorlik", "Tier-1 klass"]
    },
    {
      id: 2,
      name: "Jinko Solar 550W",
      type: "Yarim-xujayrali Panel",
      price: "1 150 000 so'm",
      image: "https://images.unsplash.com/photo-1548611635-b6e7827d7d4a?w=500&q=80",
      features: ["Yuqori haroratga chidamli", "21.3% samaradorlik", "Tier-1 klass"]
    },
    {
      id: 3,
      name: "Deye 5kW Invertor",
      type: "Gibrid Invertor",
      price: "9 500 000 so'm",
      image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=500&q=80",
      features: ["Smart boshqaruv", "Wi-Fi modul", "5 yil kafolat"]
    },
    {
      id: 4,
      name: "Gel Akkumulyator 100Ah",
      type: "Energiya Saqlagich",
      price: "2 100 000 so'm",
      image: "https://images.unsplash.com/photo-1582298538104-cdcb6c9de014?w=500&q=80",
      features: ["Uzoq muddatli xizmat", "Chuqur zaryad", "Zararsiz"]
    }
  ];

  return (
    <div className="products-page animate-fade-in section mt-padding">
      <div className="container">
        <h1 className="section-title text-center">Mahsulotlarimiz</h1>
        <p className="text-center" style={{marginBottom: '50px', color: 'var(--text-muted)'}}>
          Jahon standartlariga javob beruvchi, eng ishonchli va kafolatlangan mahsulotlar to'plami.
        </p>

        <div className="grid-3">
          {products.map(product => (
            <div key={product.id} className="product-card glass-panel">
              <div className="product-img-wrapper">
                <img src={product.image} alt={product.name} className="product-img" />
                <span className="product-badge">{product.type}</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <h4 className="product-price">{product.price}</h4>
                <ul className="product-features">
                  {product.features.map((feat, idx) => (
                    <li key={idx}><Zap size={16} className="feat-icon" /> {feat}</li>
                  ))}
                </ul>
                <button className="btn btn-primary w-100 mt-20">Batafsil ma'lumot</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
