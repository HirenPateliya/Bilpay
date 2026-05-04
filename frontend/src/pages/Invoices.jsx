import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  FileText, CheckCircle, AlertCircle, Clock, 
  MoreHorizontal, ChevronLeft, ChevronRight,
  Plus
} from 'lucide-react'
import './Invoices.css'

const API = 'http://localhost:5000/api'

export default function Invoices() {
  const [invoices, setInvoices] = useState([])
  const [filter, setFilter] = useState('Today')

  useEffect(() => {
    fetch(`${API}/invoices`)
      .then(r => r.json())
      .then(setInvoices)
      .catch(() => setInvoices([]))
  }, [])

  const stats = [
    { title: 'Total Invoices', value: '619', trend: '+25%', icon: FileText, type: 'total', trendUp: true },
    { title: 'Paid Invoices', value: '741', trend: '+10%', icon: CheckCircle, type: 'paid', trendUp: true },
    { title: 'Unpaid Invoices', value: '123', trend: '-15%', icon: AlertCircle, type: 'unpaid', trendUp: false },
    { title: 'Draft', value: '50', trend: '-3%', icon: Clock, type: 'draft', trendUp: false },
  ]

  // Mock service types since they aren't in the API
  const serviceTypes = ['Server Maintenance', 'Upgrade Plan', 'Clean Up', 'Web Development']

  return (
    <div className="invoices-page fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Invoices</h1>
        <Link to="/invoices/create" className="btn btn-primary">
          <Plus size={18} /> New Invoice
        </Link>
      </div>

      <div className="invoice-stats-grid">
        {stats.map((s, i) => (
          <div key={i} className={`stats-card ${s.type}`}>
            <div className="card-top">
              <div className="icon-box">
                <s.icon size={24} />
              </div>
              <div className={`trend ${s.trendUp ? 'up' : 'down'}`}>
                {s.trend}
              </div>
            </div>
            <div className="card-body">
              <h3>{s.value}</h3>
              <p>{s.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="invoice-table-container">
        <div className="table-header-row">
          <h2>Latest Invoices</h2>
          <div className="filter-tabs">
            {['Monthly', 'Weekly', 'Today'].map(t => (
              <button 
                key={t} 
                className={`filter-tab ${filter === t ? 'active' : ''}`}
                onClick={() => setFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrap">
          <table className="invoice-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Date</th>
                <th>Email</th>
                <th>Amount</th>
                <th>Service Type</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv, i) => (
                <tr key={inv.id}>
                  <td>
                    <div className="client-cell">
                      <div className="avatar-circle">
                        {inv.client.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div className="client-info">
                        <div className="name">{inv.client}</div>
                        <div className="id">{inv.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="date-cell">{inv.date}</td>
                  <td className="email-cell">{inv.email}</td>
                  <td className="amount-cell">${inv.amount.toLocaleString()}</td>
                  <td className="service-cell">{serviceTypes[i % serviceTypes.length]}</td>
                  <td>
                    <span className={`status-btn ${inv.status === 'Paid' ? 'paid' : 'unpaid'}`}>
                      {inv.status === 'Paid' ? 'Paid' : 'Unpaid'}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <MoreHorizontal size={20} cursor="pointer" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <div className="showing-text">
            Showing <span style={{ color: '#171725', fontWeight: 700 }}>06 of 100</span>
          </div>
          <div className="pagination">
            <button className="page-btn arrow"><ChevronLeft size={18} /></button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <button className="page-btn arrow"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
