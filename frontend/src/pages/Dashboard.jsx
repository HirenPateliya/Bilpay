import { useEffect, useState } from 'react'
import { MoreHorizontal, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'
import './Dashboard.css'

const API = 'http://localhost:5000/api'

const CircularProgress = ({ percent, color, size = 80, strokeWidth = 10, showPercent = true }) => {
  const data = [
    { value: percent },
    { value: 100 - percent }
  ]
  return (
    <div className="spending-chart" style={{ width: size, height: size, position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={size / 2 - strokeWidth}
            outerRadius={size / 2}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            stroke="none"
          >
            <Cell fill={color} />
            <Cell fill={size > 90 ? 'var(--border)' : 'rgba(255,255,255,0.2)'} />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {showPercent && (
        <span className="spending-percent" style={{
          color: size > 90 ? 'var(--text)' : '#fff',
          fontSize: size > 90 ? '16px' : '14px',
          fontWeight: '700'
        }}>
          {percent}%
        </span>
      )}
    </div>
  )
}

const miniChartData = [
  { v: 30 }, { v: 40 }, { v: 35 }, { v: 50 }, { v: 45 }, { v: 60 }, { v: 55 }
]

export default function Dashboard() {
  const [invoices, setInvoices] = useState([])
  const [txns, setTxns] = useState([])

  useEffect(() => {
    fetch(`${API}/invoices`).then(r => r.json()).then(d => setInvoices(d.slice(0, 5))).catch(() => { })
    fetch(`${API}/transactions`).then(r => r.json()).then(d => setTxns(d.slice(0, 3))).catch(() => { })
  }, [])

  return (
    <div className="dashboard-container fade-in">
      <div className="section-header">
        <h1 className="section-title" style={{ fontSize: 24 }}>Dashboard</h1>
      </div>

      <div className="top-grid">
        {/* Balance Card */}
        <div className="balance-card">
          <div>
            <p className="card-label">Balance</p>
            <h2 className="card-value">$4811,21</h2>
          </div>
          <div className="card-footer">
            <div className="card-meta">
              <p>Valid Thru</p>
              <span>03/21</span>
            </div>
            <div className="card-number">•••• •••• •••• 1234</div>
          </div>
        </div>

        {/* Income mini card */}
        <div className="mini-card">
          <div className="header">
            <div>
              <p className="title">Income</p>
              <h3 className="value">$48,21</h3>
            </div>
            <div className="trend-icon trend-up"><ArrowUpRight size={18} /></div>
          </div>
          <div className="mini-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={miniChartData}>
                <defs>
                  <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#418073" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#418073" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke="#418073" strokeWidth={2} fill="url(#gradIncome)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Outcome mini card */}
        <div className="mini-card">
          <div className="header">
            <div>
              <p className="title">Outcome</p>
              <h3 className="value">$4811,21</h3>
            </div>
            <div className="trend-icon trend-down"><ArrowDownLeft size={18} /></div>
          </div>
          <div className="mini-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={miniChartData}>
                <defs>
                  <linearGradient id="gradOutcome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EB5757" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#EB5757" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke="#EB5757" strokeWidth={2} fill="url(#gradOutcome)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Limit mini card */}
        <div className="mini-card limit-card">
          <div className="header" style={{ width: '100%' }}>
            <p className="title" style={{ width: '100%' }}>Limit</p>
          </div>
          <div className="limit-chart">
            <CircularProgress percent={75} color="#418073" size={120} strokeWidth={12} />
          </div>
        </div>
      </div>

      <div className="mid-grid">
        {/* Transaction Overview */}
        <div className="section-card">
          <div className="section-header">
            <h3 className="section-title">Transaction Overview</h3>
            <MoreHorizontal size={20} color="var(--text-muted)" />
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'M', income: 600, outcome: 400 },
                { name: 'T', income: 1100, outcome: 900 },
                { name: 'W', income: 300, outcome: 500 },
                { name: 'T', income: 700, outcome: 600 },
                { name: 'F', income: 800, outcome: 200 },
                { name: 'S', income: 400, outcome: 300 },
                { name: 'S', income: 1400, outcome: 1000 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: 'var(--shadow-md)' }} />
                <Bar dataKey="income" fill="#418073" radius={[4, 4, 0, 0]} barSize={12} />
                <Bar dataKey="outcome" fill="#f2c94c" radius={[4, 4, 0, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Spending */}
        <div className="section-card">
          <div className="section-header">
            <h3 className="section-title">Spending</h3>
            <MoreHorizontal size={20} color="var(--text-muted)" />
          </div>
          <div className="spending-grid">
            <div className="spending-card" style={{ background: '#418073' }}>
              <p className="label">Subscription</p>
              <p className="amount">$500 / $2000</p>
              <CircularProgress percent={25} color="#fff" />
            </div>
            <div className="spending-card" style={{ background: '#f2c94c' }}>
              <p className="label">Groceries</p>
              <p className="amount">$1000 / $2000</p>
              <CircularProgress percent={50} color="#fff" />
            </div>
            <div className="spending-card" style={{ background: '#9bb1d6' }}>
              <p className="label">Investment</p>
              <p className="amount">$50 / $2000</p>
              <CircularProgress percent={10} color="#fff" />
            </div>
            <div className="spending-card" style={{ background: '#eb5757' }}>
              <p className="label">Others</p>
              <p className="amount">$1500 / $2000</p>
              <CircularProgress percent={75} color="#fff" />
            </div>
          </div>
        </div>
      </div>

      <div className="bottom-grid">
        {/* Latest Invoices */}
        <div className="section-card">
          <div className="section-header">
            <h3 className="section-title">Latest Invoices</h3>
            <MoreHorizontal size={20} color="var(--text-muted)" />
          </div>
          <div className="table-wrap">
            <table className="table-invoices">
              <thead>
                <tr>
                  <th><input type="checkbox" /></th>
                  <th style={{ textAlign: 'left' }}>ID Invoice</th>
                  <th style={{ textAlign: 'left' }}>Recipient</th>
                  <th style={{ textAlign: 'left' }}>Date</th>
                  <th style={{ textAlign: 'left' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv, i) => (
                  <tr key={i}>
                    <td><input type="checkbox" /></td>
                    <td style={{ fontWeight: 600 }}>{inv.id}</td>
                    <td>{inv.client}</td>
                    <td>March 10, 2021</td>
                    <td>
                      <span className={`t-status ${inv.status === 'Paid' ? 'status-paid' : 'status-unpaid'}`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Previous Transaction */}
        <div className="section-card">
          <div className="section-header">
            <h3 className="section-title">Previous Transaction</h3>
            <MoreHorizontal size={20} color="var(--text-muted)" />
          </div>
          <div className="transaction-list">
            {[
              { name: 'Netflix Subscription', date: 'March 2, 2021', amount: '-$45', status: 'Completed', icon: ArrowUpRight, color: '#418073' },
              { name: 'Paypal Payment', date: 'March 2, 2021', amount: '+$480', status: 'Canceled', icon: ArrowDownLeft, color: '#eb5757' },
              { name: 'Spotify Subscription', date: 'March 2, 2021', amount: '+$16', status: 'Pending', icon: ArrowDownLeft, color: '#418073' },
            ].map((t, i) => (
              <div key={i} className="transaction-item">
                <div className="t-icon" style={{ background: t.color, color: '#fff' }}>
                  <t.icon size={18} />
                </div>
                <div className="t-info">
                  <p className="t-name">{t.name}</p>
                  <p className="t-date">{t.date}</p>
                </div>
                <div className="t-amount">
                  <p className="t-val">{t.amount}</p>
                </div>
                <span className={`t-status status-${t.status.toLowerCase()}`}>
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
