import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'

const API = 'http://localhost:5000/api'

export default function CreateInvoice() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ client:'', email:'', date:'', dueDate:'' })
  const [items, setItems] = useState([{ description:'', quantity:1, rate:0 }])
  const [saving, setSaving] = useState(false)

  const set = (k,v) => setForm(f=>({...f,[k]:v}))
  const setItem = (i,k,v) => setItems(arr=>arr.map((it,idx)=>idx===i?{...it,[k]:v}:it))
  const addItem = () => setItems(a=>[...a,{description:'',quantity:1,rate:0}])
  const removeItem = i => setItems(a=>a.filter((_,idx)=>idx!==i))

  const subtotal = items.reduce((s,it)=>s+(Number(it.quantity)*Number(it.rate)),0)
  const tax = subtotal*0.1
  const total = subtotal+tax

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await fetch(`${API}/invoices`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,amount:total,items:items.length})})
      navigate('/invoices')
    } catch { setSaving(false) }
  }

  return (
    <div className="fade-in">
      <div className="page-header" style={{display:'flex',alignItems:'center',gap:12}}>
        <Link to="/invoices" className="btn btn-outline btn-sm"><ArrowLeft size={14}/>Back</Link>
        <div><h1>Create Invoice</h1><p>Fill in the details to create a new invoice</p></div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid-2" style={{marginBottom:20}}>
          <div className="card">
            <div className="card-header"><h3 className="card-title">Client Information</h3></div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Client Name</label>
                <input className="form-control" placeholder="e.g. Acme Corp" value={form.client} onChange={e=>set('client',e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Client Email</label>
                <input className="form-control" type="email" placeholder="billing@client.com" value={form.email} onChange={e=>set('email',e.target.value)} required />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><h3 className="card-title">Invoice Details</h3></div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Invoice Date</label>
                <input className="form-control" type="date" value={form.date} onChange={e=>set('date',e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input className="form-control" type="date" value={form.dueDate} onChange={e=>set('dueDate',e.target.value)} required />
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{marginBottom:20}}>
          <div className="card-header">
            <h3 className="card-title">Line Items</h3>
            <button type="button" className="btn btn-outline btn-sm" onClick={addItem}><Plus size={14}/>Add Item</button>
          </div>
          <div className="card-body">
            <table style={{width:'100%',borderCollapse:'collapse'}}>
              <thead>
                <tr>
                  <th style={{textAlign:'left',padding:'8px 0',color:'var(--text-muted)',fontSize:12,fontWeight:600}}>Description</th>
                  <th style={{textAlign:'center',padding:'8px',width:80,color:'var(--text-muted)',fontSize:12,fontWeight:600}}>Qty</th>
                  <th style={{textAlign:'right',padding:'8px',width:110,color:'var(--text-muted)',fontSize:12,fontWeight:600}}>Rate ($)</th>
                  <th style={{textAlign:'right',padding:'8px',width:110,color:'var(--text-muted)',fontSize:12,fontWeight:600}}>Amount</th>
                  <th style={{width:40}}/>
                </tr>
              </thead>
              <tbody>
                {items.map((it,i)=>(
                  <tr key={i} style={{borderTop:'1px solid var(--border)'}}>
                    <td style={{padding:'8px 0'}}>
                      <input className="form-control" placeholder="Item description" value={it.description} onChange={e=>setItem(i,'description',e.target.value)} style={{marginBottom:0}} />
                    </td>
                    <td style={{padding:'8px'}}>
                      <input className="form-control" type="number" min="1" value={it.quantity} onChange={e=>setItem(i,'quantity',e.target.value)} style={{textAlign:'center',marginBottom:0}} />
                    </td>
                    <td style={{padding:'8px'}}>
                      <input className="form-control" type="number" min="0" step="0.01" value={it.rate} onChange={e=>setItem(i,'rate',e.target.value)} style={{textAlign:'right',marginBottom:0}} />
                    </td>
                    <td style={{padding:'8px',textAlign:'right',fontWeight:600}}>
                      ${(Number(it.quantity)*Number(it.rate)).toFixed(2)}
                    </td>
                    <td style={{padding:'8px'}}>
                      <button type="button" className="icon-btn" onClick={()=>removeItem(i)} style={{color:'var(--danger)'}}><Trash2 size={14}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{maxWidth:260,marginLeft:'auto',marginTop:16}}>
              <div style={{display:'flex',justifyContent:'space-between',padding:'4px 0',color:'var(--text-secondary)',fontSize:14}}>
                <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{display:'flex',justifyContent:'space-between',padding:'4px 0',color:'var(--text-secondary)',fontSize:14}}>
                <span>Tax (10%)</span><span>${tax.toFixed(2)}</span>
              </div>
              <hr className="divider"/>
              <div style={{display:'flex',justifyContent:'space-between',fontWeight:700,fontSize:16}}>
                <span>Total</span><span style={{color:'var(--primary)'}}>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{display:'flex',justifyContent:'flex-end',gap:10}}>
          <Link to="/invoices" className="btn btn-outline">Cancel</Link>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Creating...' : 'Create Invoice'}
          </button>
        </div>
      </form>
    </div>
  )
}
