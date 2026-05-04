import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Invoices from './pages/Invoices'
import InvoiceDetails from './pages/InvoiceDetails'
import CreateInvoice from './pages/CreateInvoice'
import Clients from './pages/Clients'
import CardCenter from './pages/CardCenter'
import Wallet from './pages/Wallet'
import Transactions from './pages/Transactions'

export default function App() {
  const [theme, setTheme] = useState('light')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }

  return (
    <div className="app-layout">
      <Sidebar open={sidebarOpen} />
      <div className="main-content">
        <Header theme={theme} toggleTheme={toggleTheme} toggleSidebar={() => setSidebarOpen(o => !o)} />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/invoices/:id" element={<InvoiceDetails />} />
            <Route path="/invoices/create" element={<CreateInvoice />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/cards" element={<CardCenter />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/transactions" element={<Transactions />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
