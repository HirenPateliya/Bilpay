import { useEffect, useState } from 'react'
import { Search, Mail, Phone, ExternalLink } from 'lucide-react'
import './Clients.css'

const API = 'http://localhost:5000/api'
const colors = ['#00C896','#6C63FF','#FF5B5B','#FFB84D','#3D9BE9','#F472B6','#34D399','#F59E0B']

export default function Clients() {
  const [clients, setClients] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch(`${API}/clients`).then(r=>r.json()).then(setClients).catch(()=>setClients([]))
  }, [])

  const filtered = clients.filter(c=>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="fade-in">
      <div className="page-header" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
        <div><h1>Clients</h1><p>Manage your client relationships</p></div>
        <div className="search-box" style={{width:240}}>
          <Search size={14} className="search-icon"/>
          <input placeholder="Search clients..." value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>
      </div>

      <div className="clients-grid">
        {filtered.map((c,i)=>(
          <div key={c.id} className="client-card card fade-in">
            <div className="client-card-top top_maonnn">
              <div className="avatar avatar-lg" style={{background:colors[i%colors.length],color:'#fff'}}>{c.avatar}</div>
              <span className={`badge ${c.status==='Active'?'badge-success':'badge-danger'}`}>{c.status}</span>
            </div>
            <h3 className="client-name">{c.name}</h3>
            <p className="client-company">{c.company}</p>
            <div className="client-contact">
              <span><Mail size={12}/>{c.email}</span>
              <span><Phone size={12}/>{c.phone}</span>
            </div>
            <hr className="divider"/>
            <div className="client-stats">
              <div><p className="cstat-val">{c.invoices}</p><p className="cstat-label">Invoices</p></div>
              <div><p className="cstat-val">${c.totalPaid.toLocaleString()}</p><p className="cstat-label">Total Paid</p></div>
              <div><p className="cstat-val">{c.joined.split('-')[0]}</p><p className="cstat-label">Since</p></div>
            </div>
            <button className="btn btn-outline btn-sm" style={{width:'100%',justifyContent:'center',marginTop:12}}>
              <ExternalLink size={13}/> View Client
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
