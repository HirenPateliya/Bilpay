import { useEffect, useState } from 'react'
import { Plus, Repeat, FileText, MoreHorizontal } from 'lucide-react'
import './Wallet.css'

const API = 'http://localhost:5000/api'

export default function Wallet() {
  const [invoices, setInvoices] = useState([])

  useEffect(() => {
    fetch(`${API}/invoices`).then(r => r.json()).then(d => setInvoices(d.slice(0, 5))).catch(() => {})
  }, [])

  return (
    <div className="fade-in">
      <div className="section-header" style={{ marginBottom: 32 }}>
        <h1 className="section-title" style={{ fontSize: 28 }}>Wallet</h1>
      </div>

      <div className="wallet-page-wrapper">
        <div className="wallet-main-content">
          
          <div className="wallet-top-section">
            <div className="balance-card-container">
              <div className="wallet-balance-card">
                <div className="top-up-btn">
                  <span>Top Up Balance</span>
                  <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 4, padding: 2, display: 'flex' }}>
                    <Plus size={16} />
                  </div>
                </div>
                <div>
                  <p className="card-label">Balance</p>
                  <h2 className="card-value">$4811,21</h2>
                </div>
                <div className="card-footer">
                  <div className="card-meta">
                    <p>Card Holder</p>
                    <span>Tony Soap</span>
                  </div>
                  <div className="card-number" style={{ position: 'relative' }}>
                    •••• •••• •••• 1234
                    <div className="card-circles">
                      <div className="circle-1"></div>
                      <div className="circle-2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="wallet-actions-stack" style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
              <div className="action-card teal">
                <div className="action-icon-box">
                  <Repeat size={24} />
                </div>
                <span className="action-label">Transfer</span>
              </div>
              <div className="action-card yellow">
                <div className="action-icon-box">
                  <FileText size={24} />
                </div>
                <span className="action-label">Send Invoice</span>
              </div>
            </div>
          </div>

          <div className="table-section-card">
            <div className="section-header">
              <h3 className="section-title">Latest Invoices</h3>
              <div className="filter-group">
                <button className="filter-btn">Monthly</button>
                <button className="filter-btn">Weekly</button>
                <button className="filter-btn active">Today</button>
              </div>
            </div>
            <div className="table-wrap">
              <table className="table-invoices">
                <thead>
                  <tr>
                    <th><input type="checkbox" /></th>
                    <th style={{ textAlign: 'left' }}>ID Invoice</th>
                    <th style={{ textAlign: 'left' }}>Recipient</th>
                    <th style={{ textAlign: 'left' }}>Date</th>
                    <th style={{ textAlign: 'left' }}>Email</th>
                    <th style={{ textAlign: 'left' }}>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv, i) => (
                    <tr key={i}>
                      <td><input type="checkbox" /></td>
                      <td style={{ fontWeight: 600 }}>{inv.id}</td>
                      <td>{inv.client}</td>
                      <td>March 10, 2021</td>
                      <td>{inv.client.toLowerCase().replace(' ', '')}@email.com</td>
                      <td>
                        <span className={`t-status ${inv.status === 'Paid' ? 'status-paid' : 'status-unpaid'}`}>
                          {inv.status}
                        </span>
                      </td>
                      <td><MoreHorizontal size={18} color="var(--text-muted)" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        <aside className="wallet-sidebar">
          <div className="sent-invoices-card">
            <div className="section-header">
              <h3 className="section-title">Invoices Sent</h3>
              <MoreHorizontal size={20} color="var(--text-muted)" />
            </div>
            <div className="sent-list">
              {[
                { name: 'Karen H.', time: '1h Ago', amount: '$45' },
                { name: 'Samantha W.', time: '1h Ago', amount: '$450' },
                { name: 'Johnny A.', time: '1h Ago', amount: '$75' },
                { name: 'John D.', time: '1h Ago', amount: '$124' },
                { name: 'Ipi A.', time: '1h Ago', amount: '$15' },
              ].map((s, i) => (
                <div key={i} className="sent-item">
                  <div className="sent-avatar">
                    <img src={`https://ui-avatars.com/api/?name=${s.name}&background=f1f1f5&color=171725`} alt="" style={{ width: '100%', borderRadius: '50%' }} />
                  </div>
                  <div className="sent-info">
                    <p className="sent-name">{s.name}</p>
                    <p className="sent-time">{s.time}</p>
                  </div>
                  <p className="sent-amount">{s.amount}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
