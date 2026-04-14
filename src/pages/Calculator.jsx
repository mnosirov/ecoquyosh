import { useState } from 'react';
import { Settings, BatteryCharging, Zap, Info } from 'lucide-react';
import './Calculator.css';

export default function Calculator() {
  const [inputValue, setInputValue] = useState(500);
  const [inputType, setInputType] = useState('kwh'); // 'kwh' or 'uzs'
  const [result, setResult] = useState(null);

  const calculateSystem = () => {
    let monthlyKwh = inputValue;
    
    // Yengil tarif o'rtacha 500 so'm deb hisoblaymiz
    if (inputType === 'uzs') {
      monthlyKwh = inputValue / 500;
    }

    const dailyUsage = monthlyKwh / 30;
    // O'zbekiston uchun o'rtacha quyoshli soatlar: 4.5 soat
    const requiredCapacityKW = dailyUsage / 4.5;
    
    // Tavsiya etilgan stansiya quvvati (1kW ga yahlitlanadi)
    const systemSize = Math.ceil(requiredCapacityKW);
    
    // Panel soni (Har biri taxminan 550W)
    const numPanels = Math.ceil((systemSize * 1000) / 550);
    
    // Akkumulyator (O'rtacha kunduzgi sarfning teng yarmini tunda ishlatish uchun)
    const batteryCapacity = Math.ceil(dailyUsage * 0.6);

    // Taxminiy narx (1kW tizim ~ 6,000,000 UZS)
    const estimatedPrice = systemSize * 6000000;

    setResult({
      systemSize: systemSize < 1 ? 1 : systemSize,
      numPanels: numPanels < 2 ? 2 : numPanels,
      batteryCapacity: batteryCapacity < 2 ? 2 : batteryCapacity,
      estimatedPrice: estimatedPrice < 6000000 ? 6000000 : estimatedPrice
    });
  };

  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  return (
    <div className="calculator-page animate-fade-in section mt-padding">
      <div className="container">
        <h1 className="section-title text-center">Energiya Kalkulyatori</h1>
        <p className="text-center" style={{marginBottom: '40px', color: 'var(--text-muted)'}}>
          O'z xarajatlaringizni kiriting va sizga qanday quvvatdagi quyosh tizimi kerakligini bilib oling.
        </p>

        <div className="calculator-wrapper">
          <div className="calc-input-section glass-panel">
            <h3>Parametrlarni kiriting</h3>
            <div className="input-group">
              <label>Hisoblash usuli</label>
              <div className="radio-group">
                <button 
                  className={`radio-btn ${inputType === 'kwh' ? 'active' : ''}`}
                  onClick={() => setInputType('kwh')}
                >
                  Oylik kVt/soat
                </button>
                <button 
                  className={`radio-btn ${inputType === 'uzs' ? 'active' : ''}`}
                  onClick={() => setInputType('uzs')}
                >
                  Oylik xarajat (so'm)
                </button>
              </div>
            </div>

            <div className="input-group">
              <label>{inputType === 'kwh' ? 'Oylik energiya sarfi (kVt/soat)' : 'Oylik to\'lov summasi (So\'m)'}</label>
              <input 
                type="number" 
                value={inputValue} 
                onChange={(e) => setInputValue(Number(e.target.value))}
                className="calc-input"
                min="0"
              />
            </div>

            <button className="btn btn-primary w-100" onClick={calculateSystem}>
              Hisoblash
            </button>

            <div className="calc-info">
              <Info size={24} />
              <p>Hisob-kitoblar O'zbekistonning iqlim sharoiti va o'rtacha amaldagi tariflar asosida yuritiladi (1 kVt ~ 500 so'm). Aniq qiymat uchun mutaxassisga murojaat qiling.</p>
            </div>
          </div>

          <div className="calc-result-section glass-panel">
            {result ? (
              <div className="results animate-fade-in">
                <h3>Sizga tavsiya etiladigan tizim:</h3>
                
                <div className="result-card main-result">
                  <Zap className="result-icon pulse" size={40} />
                  <div className="result-details">
                    <h4>{result.systemSize} kW</h4>
                    <span>Tavsiya etilgan stansiya quvvati</span>
                  </div>
                </div>

                <div className="grid-2 mt-20">
                  <div className="result-card">
                    <Settings className="result-icon" size={30} />
                    <div className="result-details">
                      <h4>{result.numPanels} ta </h4>
                      <span>550W Panellar</span>
                    </div>
                  </div>
                  
                  <div className="result-card">
                    <BatteryCharging className="result-icon" size={30} />
                    <div className="result-details">
                      <h4>{result.batteryCapacity} kWh</h4>
                      <span>Akkumulyator</span>
                    </div>
                  </div>
                </div>

                <div className="price-estimation mt-20">
                  <p>Taxminiy xarajat (O'rnatish bilan birga):</p>
                  <h2>~ {formatPrice(result.estimatedPrice)} so'm</h2>
                </div>
              </div>
            ) : (
              <div className="empty-result flex-center">
                <p>Natijani ko'rish uchun parametrni kiritib hisoblash tugmasini bosing.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
