import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Download, Send, Printer } from 'lucide-react'
import './InvoiceDetails.css'

const API = 'http://localhost:5000/api'

export default function InvoiceDetails() {
  const { id } = useParams()
  const [inv, setInv] = useState(null)

  useEffect(() => {
    fetch(`${API}/invoices/${id}`).then(r=>r.json()).then(setInv).catch(()=>{})
  }, [id])

  if (!inv) return <div className="fade-in" style={{textAlign:'center',padding:60,color:'var(--text-muted)'}}>Loading...</div>

  const subtotal = inv.items?.reduce((s,i)=>s+i.amount,0) || inv.amount
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <div className="fade-in">
      <div className="page-header" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <Link to="/invoices" className="btn btn-outline btn-sm"><ArrowLeft size={14}/>Back</Link>
          <div>
            <h1>{inv.id}</h1>
            <p>Invoice Details</p>
          </div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn btn-outline btn-sm"><Printer size={14}/>Print</button>
          <button className="btn btn-outline btn-sm"><Download size={14}/>PDF</button>
          <button className="btn btn-primary btn-sm"><Send size={14}/>Send</button>
        </div>
      </div>

      <div className="invoice-paper card">
        <div className="inv-header">
          <div>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
              <div style={{width:36,height:36,background:'var(--primary)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontSize:18}}>⚡</div>
              <span style={{fontSize:22,fontWeight:800,color:'var(--text)'}}>Bil<span style={{color:'var(--primary)'}}>pay</span></span>
            </div>
            <p style={{color:'var(--text-muted)',fontSize:13}}>123 Finance Street, New York, NY 10001</p>
            <p style={{color:'var(--text-muted)',fontSize:13}}>billing@bilpay.com • +1 (555) 000-0000</p>
          </div>
          <div style={{textAlign:'right'}}>
            <h2 style={{fontSize:28,fontWeight:800,color:'var(--primary)'}}>INVOICE</h2>
            <p style={{fontSize:15,fontWeight:600,color:'var(--text)'}}>{inv.id}</p>
            <div style={{marginTop:8}}>
              <span className={`badge ${inv.status==='Paid'?'badge-success':inv.status==='Pending'?'badge-warning':'badge-danger'}`} style={{fontSize:13}}>
                {inv.status}
              </span>
            </div>
          </div>
        </div>

        <div className="inv-meta">
          <div>
            <p className="inv-meta-label">Bill To</p>
            <p style={{fontWeight:600,fontSize:15}}>{inv.client}</p>
            <p style={{color:'var(--text-secondary)',fontSize:13}}>{inv.email}</p>
          </div>
          <div>
            <p className="inv-meta-label">Invoice Date</p>
            <p style={{fontWeight:500}}>{inv.date}</p>
          </div>
          <div>
            <p className="inv-meta-label">Due Date</p>
            <p style={{fontWeight:500,color:inv.status==='Overdue'?'var(--danger)':undefined}}>{inv.dueDate}</p>
          </div>
        </div>

        <hr className="divider" />

        <table style={{width:'100%',borderCollapse:'collapse',marginBottom:16}}>
          <thead>
            <tr style={{background:'var(--surface2)'}}>
              <th style={{padding:'10px 16px',textAlign:'left',fontWeight:600,color:'var(--text-muted)',fontSize:12,textTransform:'uppercase'}}>Description</th>
              <th style={{padding:'10px 16px',textAlign:'center',fontWeight:600,color:'var(--text-muted)',fontSize:12,textTransform:'uppercase'}}>Qty</th>
              <th style={{padding:'10px 16px',textAlign:'right',fontWeight:600,color:'var(--text-muted)',fontSize:12,textTransform:'uppercase'}}>Rate</th>
              <th style={{padding:'10px 16px',textAlign:'right',fontWeight:600,color:'var(--text-muted)',fontSize:12,textTransform:'uppercase'}}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {inv.items?.map((item,i)=>(
              <tr key={i} style={{borderBottom:'1px solid var(--border)'}}>
                <td style={{padding:'14px 16px'}}>{item.description}</td>
                <td style={{padding:'14px 16px',textAlign:'center',color:'var(--text-secondary)'}}>{item.quantity}</td>
                <td style={{padding:'14px 16px',textAlign:'right',color:'var(--text-secondary)'}}>${item.rate.toFixed(2)}</td>
                <td style={{padding:'14px 16px',textAlign:'right',fontWeight:600}}>${item.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="inv-totals">
          <div className="inv-total-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="inv-total-row"><span>Tax (10%)</span><span>${tax.toFixed(2)}</span></div>
          <hr className="divider" style={{margin:'8px 0'}}/>
          <div className="inv-total-row total">
            <span>Total</span>
            <span style={{color:'var(--primary)',fontSize:20,fontWeight:700}}>${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="inv-footer">
          <p style={{color:'var(--text-muted)',fontSize:13}}>Thank you for your business! Payment is due within 30 days.</p>
          <p style={{color:'var(--text-muted)',fontSize:13}}>Please make payment to: Bilpay Inc • SWIFT: BILP0001 • IBAN: US00 1234 5678 9012</p>
        </div>
      </div>
    </div>
  )
}
