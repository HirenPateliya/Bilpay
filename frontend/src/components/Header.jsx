import { Search, Bell, Mail, Settings } from 'lucide-react'
import './Header.css'

export default function Header() {
  return (
    <header className="topbar">
      <div className="topbar-left">
      </div>
      <div className="topbar-center">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input placeholder="Search..." />
        </div>
      </div>
      <div className="topbar-right">
        <div className="topbar-actions">
          <button className="action-btn">
            <Bell size={20} />
            <span className="btn-dot" />
          </button>
          <button className="action-btn">
            <Mail size={20} />
            <span className="btn-dot" />
          </button>
          <button className="action-btn">
            <Settings size={20} />
          </button>
        </div>
        <div className="divider-v" />
        <div className="user-profile">
          <div className="user-info">
            <p className="user-name">Tony Soap</p>
            <p className="user-role">Admin</p>
          </div>
          <div className="user-avatar">
            <img src="https://ui-avatars.com/api/?name=Tony+Soap&background=f1f1f5&color=171725" alt="Avatar" />
          </div>
        </div>
      </div>
    </header>
  )
}
