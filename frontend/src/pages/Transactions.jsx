import { useEffect, useState } from 'react'
import { Search, Download, Eye, MoreHorizontal, ArrowUpRight, ArrowDownLeft } from 'lucide-react'

const API = 'http://localhost:5000/api'
const avatarColors = ['#00C896', '#6C63FF', '#FF5B5B', '#FFB84D', '#3D9BE9', '#F472B6', '#34D399', '#F59E0B']

export default function Transactions() {
  const [txns, setTxns] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch(`${API}/transactions`).then(r => r.json()).then(setTxns).catch(() => setTxns([]))
  }, [])

  const filtered = txns.filter(t => 
    t.client.toLowerCase().includes(search.toLowerCase()) || 
    t.id.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1>Transactions</h1>
          <p>History of all your payments and receipts</p>
        </div>
        <button className="btn btn-outline btn-sm"><Download size={16} />Download Statement</button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="search-box" style={{ width: 300 }}>
            <Search size={15} className="search-icon" />
            <input placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-outline btn-sm">All Time</button>
            <button className="btn btn-outline btn-sm">Filter</button>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>TXN ID</th>
                  <th>Client</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => (
                  <tr key={t.id}>
                    <td><span style={{ fontWeight: 600, color: 'var(--primary)' }}>{t.id}</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="avatar avatar-sm" style={{ background: avatarColors[i % avatarColors.length], color: '#fff' }}>{t.avatar}</div>
                        {t.client}
                      </div>
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>{t.date}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: t.type === 'Credit' ? 'var(--success)' : 'var(--text-secondary)' }}>
                        {t.type === 'Credit' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                        {t.type}
                      </div>
                    </td>
                    <td style={{ fontWeight: 700, color: t.type === 'Credit' ? 'var(--success)' : 'var(--text)' }}>
                      {t.type === 'Credit' ? '+' : '-'}${t.amount.toLocaleString()}
                    </td>
                    <td>
                      <span className={`badge ${t.status === 'Completed' ? 'badge-success' : t.status === 'Pending' ? 'badge-warning' : 'badge-danger'}`}>
                        {t.status}
                      </span>
                    </td>
                    <td>
                      <button className="icon-btn"><MoreHorizontal size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
