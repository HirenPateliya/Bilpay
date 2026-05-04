import { NavLink } from 'react-router-dom'
import { LayoutGrid, Wallet, FileText, PlusCircle, CreditCard, Repeat, Users, ChevronDown, Zap } from 'lucide-react'
import './Sidebar.css'

const NAV = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Wallet', icon: Wallet, path: '/wallet' },
  { label: 'Invoices', icon: FileText, path: '/invoices', badge: '3' },
  { label: 'Create Invoices', icon: PlusCircle, path: '/invoices/create' },
  { label: 'Card', icon: CreditCard, path: '/cards', hasArrow: true },
  { label: 'Transaction', icon: Repeat, path: '/transactions' },
  { label: 'Clients', icon: Users, path: '/clients' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Zap size={24} color="var(--primary)" fill="var(--primary)" />
        <span className="logo-text">Bilpay</span>
      </div>
      <nav className="sidebar-nav">
        {NAV.map(({ label, icon: Icon, path, badge, hasArrow }) => (
          <NavLink key={path} to={path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Icon size={20} />
            <span>{label}</span>
            {badge && <span className="nav-badge">{badge}</span>}
            {hasArrow && <ChevronDown size={14} className="nav-arrow" />}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
