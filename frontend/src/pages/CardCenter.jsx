import { useEffect, useState } from 'react'
import { Plus, CreditCard, Lock, Eye, EyeOff } from 'lucide-react'
import './CardCenter.css'

const API = 'http://localhost:5000/api'

export default function CardCenter() {
  const [cards, setCards] = useState([])
  const [showNumbers, setShowNumbers] = useState({})

  useEffect(() => {
    fetch(`${API}/cards`).then(r => r.json()).then(setCards).catch(() => setCards([]))
  }, [])

  const toggleNumber = (id) => {
    setShowNumbers(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1>Card Center</h1>
          <p>Manage your linked payment cards</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} />Add New Card</button>
      </div>

      <div className="cards-list">
        {cards.map((card) => (
          <div key={card.id} className={`payment-card ${card.color}`}>
            <div className="card-top">
              <CreditCard size={24} />
              <span className="card-type">{card.type}</span>
            </div>
            <div className="card-number-container">
              <p className="card-number">
                {showNumbers[card.id] ? card.number.replace(/\*/g, '•') : card.number}
              </p>
              <button className="toggle-btn" onClick={() => toggleNumber(card.id)}>
                {showNumbers[card.id] ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <div className="card-bottom">
              <div className="card-info">
                <p className="label">CARD HOLDER</p>
                <p className="value">{card.holder}</p>
              </div>
              <div className="card-info">
                <p className="label">EXPIRES</p>
                <p className="value">{card.expiry}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <div className="card-header">
          <h3 className="card-title">Card Settings</h3>
        </div>
        <div className="card-body">
          <div className="settings-list">
            <div className="setting-item">
              <div className="setting-info">
                <p className="setting-name">Online Payments</p>
                <p className="setting-desc">Enable or disable online transactions</p>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider round"></span>
              </label>
            </div>
            <hr className="divider" />
            <div className="setting-item">
              <div className="setting-info">
                <p className="setting-name">Contactless Payments</p>
                <p className="setting-desc">Use your card for NFC payments</p>
              </div>
              <label className="switch">
                <input type="checkbox" />
                <span className="slider round"></span>
              </label>
            </div>
            <hr className="divider" />
            <div className="setting-item">
              <div className="setting-info">
                <p className="setting-name">ATM Withdrawals</p>
                <p className="setting-desc">Enable or disable cash withdrawals</p>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider round"></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
