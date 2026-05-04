const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ─── Mock Data ────────────────────────────────────────────────────────────────

const stats = {
  totalRevenue: 48295.50,
  totalInvoices: 1284,
  totalClients: 392,
  pendingAmount: 12430.00,
  revenueChange: 12.5,
  invoicesChange: 8.2,
  clientsChange: 4.1,
  pendingChange: -3.7,
};

const revenueChart = [
  { month: 'Jan', income: 32000, expense: 18000 },
  { month: 'Feb', income: 28000, expense: 15000 },
  { month: 'Mar', income: 41000, expense: 22000 },
  { month: 'Apr', income: 37000, expense: 19000 },
  { month: 'May', income: 45000, expense: 24000 },
  { month: 'Jun', income: 52000, expense: 28000 },
  { month: 'Jul', income: 48000, expense: 25000 },
  { month: 'Aug', income: 61000, expense: 30000 },
  { month: 'Sep', income: 55000, expense: 27000 },
  { month: 'Oct', income: 67000, expense: 33000 },
  { month: 'Nov', income: 72000, expense: 38000 },
  { month: 'Dec', income: 80000, expense: 42000 },
];

const transactions = [
  { id: 'TXN-001', client: 'Acme Corp', amount: 4200.00, date: '2024-12-01', status: 'Completed', type: 'Credit', avatar: 'AC' },
  { id: 'TXN-002', client: 'BlueStar Ltd', amount: 1850.50, date: '2024-12-02', status: 'Pending', type: 'Debit', avatar: 'BL' },
  { id: 'TXN-003', client: 'ClearPath Inc', amount: 9300.00, date: '2024-12-03', status: 'Completed', type: 'Credit', avatar: 'CP' },
  { id: 'TXN-004', client: 'DeltaForce Co', amount: 670.25, date: '2024-12-04', status: 'Failed', type: 'Debit', avatar: 'DF' },
  { id: 'TXN-005', client: 'Echo Systems', amount: 3100.75, date: '2024-12-05', status: 'Completed', type: 'Credit', avatar: 'ES' },
  { id: 'TXN-006', client: 'FrontEdge LLC', amount: 2250.00, date: '2024-12-06', status: 'Pending', type: 'Credit', avatar: 'FE' },
  { id: 'TXN-007', client: 'GlobalNet AG', amount: 8750.00, date: '2024-12-07', status: 'Completed', type: 'Credit', avatar: 'GN' },
  { id: 'TXN-008', client: 'HorizonTech', amount: 5400.00, date: '2024-12-08', status: 'Pending', type: 'Debit', avatar: 'HT' },
];

const invoices = [
  { id: 'INV-2024-001', client: 'Acme Corp', email: 'billing@acme.com', amount: 4200.00, date: '2024-12-01', dueDate: '2024-12-31', status: 'Paid', items: 3 },
  { id: 'INV-2024-002', client: 'BlueStar Ltd', email: 'finance@bluestar.com', amount: 1850.50, date: '2024-12-02', dueDate: '2025-01-01', status: 'Pending', items: 2 },
  { id: 'INV-2024-003', client: 'ClearPath Inc', email: 'accounts@clearpath.com', amount: 9300.00, date: '2024-12-03', dueDate: '2025-01-02', status: 'Paid', items: 5 },
  { id: 'INV-2024-004', client: 'DeltaForce Co', email: 'pay@deltaforce.com', amount: 670.25, date: '2024-12-04', dueDate: '2024-12-25', status: 'Overdue', items: 1 },
  { id: 'INV-2024-005', client: 'Echo Systems', email: 'billing@echosys.com', amount: 3100.75, date: '2024-12-05', dueDate: '2025-01-05', status: 'Paid', items: 4 },
  { id: 'INV-2024-006', client: 'FrontEdge LLC', email: 'ap@frontedge.com', amount: 2250.00, date: '2024-12-06', dueDate: '2025-01-06', status: 'Pending', items: 2 },
  { id: 'INV-2024-007', client: 'GlobalNet AG', email: 'invoice@globalnet.ag', amount: 8750.00, date: '2024-12-07', dueDate: '2025-01-07', status: 'Paid', items: 6 },
  { id: 'INV-2024-008', client: 'HorizonTech', email: 'billing@horizontech.io', amount: 5400.00, date: '2024-12-08', dueDate: '2024-12-28', status: 'Overdue', items: 3 },
  { id: 'INV-2024-009', client: 'InnovateCo', email: 'finance@innovate.co', amount: 1200.00, date: '2024-12-09', dueDate: '2025-01-09', status: 'Pending', items: 1 },
  { id: 'INV-2024-010', client: 'JetStream Corp', email: 'accounts@jetstream.com', amount: 6800.00, date: '2024-12-10', dueDate: '2025-01-10', status: 'Paid', items: 4 },
];

const clients = [
  { id: 'CLT-001', name: 'Acme Corp', email: 'billing@acme.com', phone: '+1 (555) 001-0001', company: 'Acme Corporation', invoices: 14, totalPaid: 42800, status: 'Active', avatar: 'AC', joined: '2022-03-15' },
  { id: 'CLT-002', name: 'BlueStar Ltd', email: 'finance@bluestar.com', phone: '+1 (555) 002-0002', company: 'BlueStar Limited', invoices: 8, totalPaid: 18500, status: 'Active', avatar: 'BL', joined: '2023-01-20' },
  { id: 'CLT-003', name: 'ClearPath Inc', email: 'accounts@clearpath.com', phone: '+1 (555) 003-0003', company: 'ClearPath Incorporated', invoices: 22, totalPaid: 93000, status: 'Active', avatar: 'CP', joined: '2021-07-10' },
  { id: 'CLT-004', name: 'DeltaForce Co', email: 'pay@deltaforce.com', phone: '+1 (555) 004-0004', company: 'DeltaForce Company', invoices: 5, totalPaid: 6700, status: 'Inactive', avatar: 'DF', joined: '2023-05-01' },
  { id: 'CLT-005', name: 'Echo Systems', email: 'billing@echosys.com', phone: '+1 (555) 005-0005', company: 'Echo Systems LLC', invoices: 17, totalPaid: 31000, status: 'Active', avatar: 'ES', joined: '2022-09-12' },
  { id: 'CLT-006', name: 'FrontEdge LLC', email: 'ap@frontedge.com', phone: '+1 (555) 006-0006', company: 'FrontEdge LLC', invoices: 9, totalPaid: 22500, status: 'Active', avatar: 'FE', joined: '2023-02-28' },
  { id: 'CLT-007', name: 'GlobalNet AG', email: 'invoice@globalnet.ag', phone: '+49 30 1234567', company: 'GlobalNet AG', invoices: 31, totalPaid: 87500, status: 'Active', avatar: 'GN', joined: '2020-11-05' },
  { id: 'CLT-008', name: 'HorizonTech', email: 'billing@horizontech.io', phone: '+1 (555) 008-0008', company: 'HorizonTech Inc', invoices: 12, totalPaid: 54000, status: 'Active', avatar: 'HT', joined: '2022-06-18' },
];

const cards = [
  { id: 'CRD-001', number: '**** **** **** 4821', holder: 'John Mitchell', expiry: '09/26', type: 'Visa', balance: 24350.00, color: 'teal' },
  { id: 'CRD-002', number: '**** **** **** 7392', holder: 'John Mitchell', expiry: '03/27', type: 'Mastercard', balance: 12840.50, color: 'purple' },
  { id: 'CRD-003', number: '**** **** **** 1156', holder: 'John Mitchell', expiry: '11/25', type: 'Visa', balance: 5920.75, color: 'blue' },
];

const walletStats = {
  totalBalance: 43111.25,
  totalSent: 28430.00,
  totalReceived: 71541.25,
  monthlyLimit: 50000,
  used: 28430.00,
};

const walletTransactions = [
  { id: 'WLT-001', desc: 'Payment from Acme Corp', amount: 4200.00, date: '2024-12-01', type: 'in' },
  { id: 'WLT-002', desc: 'Service Fee', amount: -45.00, date: '2024-12-01', type: 'out' },
  { id: 'WLT-003', desc: 'Payment from ClearPath', amount: 9300.00, date: '2024-12-03', type: 'in' },
  { id: 'WLT-004', desc: 'Refund to DeltaForce', amount: -670.25, date: '2024-12-04', type: 'out' },
  { id: 'WLT-005', desc: 'Payment from Echo Systems', amount: 3100.75, date: '2024-12-05', type: 'in' },
  { id: 'WLT-006', desc: 'Transfer to Bank', amount: -10000.00, date: '2024-12-06', type: 'out' },
];

const invoiceItems = [
  { description: 'Web Design Services', quantity: 1, rate: 2500.00, amount: 2500.00 },
  { description: 'Frontend Development', quantity: 40, rate: 35.00, amount: 1400.00 },
  { description: 'Backend Integration', quantity: 20, rate: 45.00, amount: 900.00 },
  { description: 'UI/UX Consultation', quantity: 5, rate: 80.00, amount: 400.00 },
];

// ─── Routes ──────────────────────────────────────────────────────────────────

app.get('/api/stats', (req, res) => res.json(stats));
app.get('/api/revenue-chart', (req, res) => res.json(revenueChart));
app.get('/api/transactions', (req, res) => res.json(transactions));
app.get('/api/invoices', (req, res) => res.json(invoices));
app.get('/api/invoices/:id', (req, res) => {
  const inv = invoices.find(i => i.id === req.params.id);
  if (!inv) return res.status(404).json({ error: 'Not found' });
  res.json({ ...inv, items: invoiceItems });
});
app.post('/api/invoices', (req, res) => {
  const newInvoice = { id: `INV-2024-${String(invoices.length + 1).padStart(3,'0')}`, ...req.body, status: 'Pending' };
  invoices.push(newInvoice);
  res.status(201).json(newInvoice);
});
app.get('/api/clients', (req, res) => res.json(clients));
app.get('/api/clients/:id', (req, res) => {
  const client = clients.find(c => c.id === req.params.id);
  if (!client) return res.status(404).json({ error: 'Not found' });
  res.json(client);
});
app.get('/api/cards', (req, res) => res.json(cards));
app.get('/api/wallet', (req, res) => res.json({ stats: walletStats, transactions: walletTransactions }));

app.get('/', (req, res) => res.json({ message: 'Bilpay API running ✓', version: '1.0.0' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Bilpay API running on http://localhost:${PORT}`));
