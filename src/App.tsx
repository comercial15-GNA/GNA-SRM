import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Search, 
  Plus, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  TrendingUp,
  Package,
  Star,
  ChevronRight,
  Filter,
  ArrowRight,
  ShieldCheck,
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  DollarSign,
  Truck,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

import { User, Supplier, Demand, Proposal, TaxonomyItem } from './types';

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger', size?: 'sm' | 'md' | 'lg' }>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm',
      secondary: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm',
      outline: 'border border-slate-200 bg-transparent hover:bg-slate-50 text-slate-700',
      ghost: 'bg-transparent hover:bg-slate-100 text-slate-600',
      danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
    };
    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2',
      lg: 'px-6 py-3 text-lg',
    };
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

const Card = ({ children, className, title, subtitle, action }: { children: React.ReactNode, className?: string, title?: string, subtitle?: string, action?: React.ReactNode }) => (
  <div className={cn('bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden', className)}>
    {(title || subtitle || action) && (
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          {title && <h3 className="text-lg font-semibold text-slate-900">{title}</h3>}
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
    )}
    <div className="p-6">{children}</div>
  </div>
);

const Badge = ({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' }) => {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-indigo-100 text-indigo-700',
  };
  return (
    <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', variants[variant])}>
      {children}
    </span>
  );
};

// --- Pages ---

const LoginPage = ({ onLogin }: { onLogin: (user: User, token: string) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        onLogin(data.user, data.token);
        navigate('/');
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Erro ao conectar com o servidor');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 text-white mb-4 shadow-lg">
            <Building2 size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">GNA SRM</h1>
          <p className="text-slate-500 mt-2">Supplier Relationship Management</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm flex items-center gap-2">
                <AlertCircle size={16} />
                {error}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
              <input 
                type="email" 
                required 
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="exemplo@gna.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
              <input 
                type="password" 
                required 
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            <Button type="submit" className="w-full">Entrar</Button>
          </form>
          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500">
              É um fornecedor? <Link to="/register" className="text-indigo-600 font-medium hover:underline">Cadastre-se aqui</Link>
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

const SupplierRegisterPage = () => {
  const [step, setStep] = useState(1);
  const [acceptedLgpd, setAcceptedLgpd] = useState(false);
  const [formData, setFormData] = useState({
    supplier: {
      type: 'PJ',
      tax_id: '',
      name: '',
      trade_name: '',
      address: '',
      city: '',
      state: '',
      country: 'Brasil',
      phone: '',
      mobile: '',
      whatsapp: '',
      email: '',
      website: '',
      description: '',
    },
    user: {
      email: '',
      password: '',
    }
  });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedLgpd) return alert('Você deve aceitar os termos da LGPD');
    
    try {
      const res = await fetch('/api/suppliers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert('Cadastro realizado com sucesso! Aguarde a aprovação.');
        navigate('/login');
      } else {
        const data = await res.json();
        alert(data.message);
      }
    } catch (err) {
      alert('Erro ao realizar cadastro');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900">Cadastro de Fornecedor</h1>
          <p className="text-slate-500 mt-2">Junte-se à rede de parceiros da GNA</p>
        </div>

        <Card>
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-xl text-indigo-700">
                <ShieldCheck size={24} />
                <div>
                  <h3 className="font-semibold">Conformidade LGPD</h3>
                  <p className="text-sm">Os dados fornecidos serão utilizados exclusivamente para uso interno da GNA na gestão de fornecedores e processos de compra.</p>
                </div>
              </div>
              <div className="prose prose-sm max-h-60 overflow-y-auto p-4 border border-slate-200 rounded-lg bg-slate-50">
                <p>Ao se cadastrar, você concorda que a GNA armazene e processe seus dados corporativos e de contato para fins de:</p>
                <ul>
                  <li>Avaliação de capacidade técnica e comercial;</li>
                  <li>Envio de solicitações de cotação (RFPs);</li>
                  <li>Gestão de contratos e pagamentos;</li>
                  <li>Avaliação de desempenho de fornecedores.</li>
                </ul>
                <p>Garantimos que seus dados não serão compartilhados com terceiros sem autorização prévia.</p>
              </div>
              <label className="flex items-start gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="mt-1 w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  checked={acceptedLgpd}
                  onChange={e => setAcceptedLgpd(e.target.checked)}
                />
                <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
                  Li e aceito os termos de uso de dados conforme a Lei Geral de Proteção de Dados (LGPD).
                </span>
              </label>
              <Button 
                className="w-full" 
                disabled={!acceptedLgpd}
                onClick={() => setStep(2)}
              >
                Continuar para Cadastro
              </Button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Pessoa</label>
                  <div className="flex gap-4">
                    {['PJ', 'PF'].map(type => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          name="type" 
                          checked={formData.supplier.type === type}
                          onChange={() => setFormData({ ...formData, supplier: { ...formData.supplier, type: type as 'PJ' | 'PF' } })}
                          className="text-indigo-600"
                        />
                        <span className="text-sm">{type === 'PJ' ? 'Pessoa Jurídica' : 'Pessoa Física'}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{formData.supplier.type === 'PJ' ? 'CNPJ' : 'CPF'}</label>
                  <input 
                    required
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.supplier.tax_id}
                    onChange={e => setFormData({ ...formData, supplier: { ...formData.supplier, tax_id: e.target.value } })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Razão Social / Nome Completo</label>
                  <input 
                    required
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.supplier.name}
                    onChange={e => setFormData({ ...formData, supplier: { ...formData.supplier, name: e.target.value } })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nome Fantasia</label>
                  <input 
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.supplier.trade_name}
                    onChange={e => setFormData({ ...formData, supplier: { ...formData.supplier, trade_name: e.target.value } })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Telefone</label>
                  <input 
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.supplier.phone}
                    onChange={e => setFormData({ ...formData, supplier: { ...formData.supplier, phone: e.target.value } })}
                    placeholder="(00) 0000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">WhatsApp</label>
                  <input 
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.supplier.whatsapp}
                    onChange={e => setFormData({ ...formData, supplier: { ...formData.supplier, whatsapp: e.target.value } })}
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">E-mail Corporativo</label>
                  <input 
                    type="email"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.supplier.email}
                    onChange={e => setFormData({ ...formData, supplier: { ...formData.supplier, email: e.target.value, user: { ...formData.user, email: e.target.value } } })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Senha de Acesso</label>
                  <input 
                    type="password"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.user.password}
                    onChange={e => setFormData({ ...formData, user: { ...formData.user, password: e.target.value } })}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Descrição da Empresa / Escopo</label>
                  <textarea 
                    rows={3}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.supplier.description}
                    onChange={e => setFormData({ ...formData, supplier: { ...formData.supplier, description: e.target.value } })}
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(1)}>Voltar</Button>
                <Button type="submit" className="flex-1">Finalizar Cadastro</Button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
};

const Dashboard = ({ user }: { user: User }) => {
  const [stats, setStats] = useState<any>(null);
  const [demands, setDemands] = useState<Demand[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/stats', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(setStats);
    
    fetch('/api/demands', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(setDemands);
  }, []);

  const chartData = [
    { name: 'Jan', value: 400 },
    { name: 'Fev', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Abr', value: 800 },
    { name: 'Mai', value: 500 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Olá, {user.email.split('@')[0]}</h1>
          <p className="text-slate-500">Bem-vindo ao painel de controle GNA SRM.</p>
        </div>
        <div className="flex gap-3">
          {user.role !== 'supplier' && (
            <Link to="/demands/new">
              <Button className="gap-2"><Plus size={18} /> Nova Demanda</Button>
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Fornecedores', value: stats?.totalSuppliers || 0, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Demandas Abertas', value: stats?.openDemands || 0, icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Propostas Recebidas', value: stats?.totalProposals || 0, icon: MessageSquare, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Vendas Concluídas', value: stats?.wonProposals || 0, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <div key={i}>
            <Card className="p-0">
              <div className="p-6 flex items-center gap-4">
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.bg, stat.color)}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2" title="Volume de Negócios" subtitle="Evolução mensal de propostas ganhas">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Demandas Recentes" subtitle="Últimas solicitações no sistema">
          <div className="space-y-4">
            {demands.slice(0, 5).map(demand => (
              <div key={demand.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center',
                    demand.urgency === 'high' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-600'
                  )}>
                    <FileText size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 line-clamp-1">{demand.title}</p>
                    <p className="text-xs text-slate-500">{demand.category_name}</p>
                  </div>
                </div>
                <Badge variant={demand.status === 'open' ? 'success' : 'default'}>{demand.status}</Badge>
              </div>
            ))}
            <Link to="/demands" className="block text-center text-sm font-medium text-indigo-600 hover:underline pt-2">
              Ver todas as demandas
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

const Sidebar = ({ user, onLogout }: { user: User, onLogout: () => void }) => {
  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { label: 'Fornecedores', icon: Users, path: '/suppliers', roles: ['admin', 'buyer', 'commercial'] },
    { label: 'Demandas', icon: FileText, path: '/demands' },
    { label: 'Taxonomia', icon: Package, path: '/taxonomy', roles: ['admin'] },
    { label: 'Configurações', icon: Settings, path: '/settings' },
  ];

  const filteredMenu = menuItems.filter(item => !item.roles || item.roles.includes(user.role));

  return (
    <div className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
          <Building2 size={24} />
        </div>
        <span className="text-xl font-bold text-slate-900">GNA SRM</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {filteredMenu.map((item, i) => (
          <Link 
            key={i} 
            to={item.path}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-all group"
          >
            <item.icon size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-4 mb-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Usuário</p>
          <p className="text-sm font-bold text-slate-900 truncate">{user.email}</p>
          <p className="text-xs text-slate-500 capitalize">{user.role}</p>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all font-medium"
        >
          <LogOut size={20} />
          Sair
        </button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (user: User, token: string) => {
    setUser(user);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  if (loading) return null;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!user ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/" />} />
        <Route path="/register" element={<SupplierRegisterPage />} />
        
        <Route path="/*" element={
          user ? (
            <div className="flex min-h-screen bg-slate-50">
              <Sidebar user={user} onLogout={handleLogout} />
              <main className="flex-1 p-8 overflow-y-auto">
                <Routes>
                  <Route path="/" element={<Dashboard user={user} />} />
                  <Route path="/suppliers" element={<SuppliersList />} />
                  <Route path="/demands" element={<DemandsList user={user} />} />
                  <Route path="/demands/new" element={<CreateDemand />} />
                  <Route path="/demands/:id" element={<DemandDetails user={user} />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
            </div>
          ) : <Navigate to="/login" />
        } />
      </Routes>
    </BrowserRouter>
  );
}

// --- Sub-Pages ---

const SuppliersList = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/suppliers', { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } })
      .then(res => res.json())
      .then(setSuppliers);
  }, []);

  const filtered = suppliers.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.trade_name.toLowerCase().includes(search.toLowerCase()) ||
    s.tax_id.includes(search)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Base de Fornecedores</h1>
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nome, CNPJ ou categoria..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map(supplier => (
          <div key={supplier.id}>
            <Card className="hover:border-indigo-200 transition-colors cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                  <Building2 size={24} />
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-bold">{supplier.rating.toFixed(1)}</span>
                </div>
              </div>
              <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{supplier.trade_name || supplier.name}</h3>
              <p className="text-xs text-slate-500 mb-4">{supplier.tax_id}</p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin size={14} /> {supplier.city}, {supplier.state}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail size={14} /> {supplier.email}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="info">Usinagem</Badge>
                <Badge variant="info">Caldeiraria</Badge>
              </div>
              <Button variant="outline" className="w-full gap-2">Ver Perfil Completo <ChevronRight size={16} /></Button>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

const DemandsList = ({ user }: { user: User }) => {
  const [demands, setDemands] = useState<Demand[]>([]);

  useEffect(() => {
    fetch('/api/demands', { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } })
      .then(res => res.json())
      .then(setDemands);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Demandas e RFPs</h1>
        {user.role !== 'supplier' && (
          <Link to="/demands/new">
            <Button className="gap-2"><Plus size={18} /> Nova Demanda</Button>
          </Link>
        )}
      </div>

      <Card className="p-0 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Demanda</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Categoria</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Urgência</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Prazo</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {demands.map(demand => (
              <tr key={demand.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-semibold text-slate-900">{demand.title}</p>
                  <p className="text-xs text-slate-500">ID: #{demand.id}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{demand.category_name}</td>
                <td className="px-6 py-4">
                  <Badge variant={demand.urgency === 'high' ? 'danger' : demand.urgency === 'medium' ? 'warning' : 'info'}>
                    {demand.urgency}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {new Date(demand.response_deadline).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <Badge variant={demand.status === 'open' ? 'success' : 'default'}>{demand.status}</Badge>
                </td>
                <td className="px-6 py-4">
                  <Link to={`/demands/${demand.id}`}>
                    <Button variant="ghost" size="sm">Ver Detalhes</Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const CreateDemand = () => {
  const [taxonomy, setTaxonomy] = useState<TaxonomyItem[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category_id: '',
    urgency: 'medium',
    response_deadline: '',
    quantity: 1,
    delivery_location: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/taxonomy').then(res => res.json()).then(setTaxonomy);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/demands', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(formData),
    });
    if (res.ok) {
      navigate('/demands');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Criar Nova Demanda</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Título da Demanda</label>
              <input 
                required
                className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="Ex: Rolamento Britador Sandvik"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Descrição Técnica</label>
              <textarea 
                required
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Descreva detalhadamente os requisitos técnicos..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Categoria (Taxonomia)</label>
                <select 
                  required
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.category_id}
                  onChange={e => setFormData({ ...formData, category_id: e.target.value })}
                >
                  <option value="">Selecione...</option>
                  {taxonomy.filter(t => t.parent_id).map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Urgência</label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.urgency}
                  onChange={e => setFormData({ ...formData, urgency: e.target.value as any })}
                >
                  <option value="low">Baixa</option>
                  <option value="medium">Média</option>
                  <option value="high">Alta</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Prazo de Resposta</label>
                <input 
                  type="date"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.response_deadline}
                  onChange={e => setFormData({ ...formData, response_deadline: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Quantidade</label>
                <input 
                  type="number"
                  required
                  min="1"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.quantity}
                  onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Local de Entrega</label>
              <input 
                required
                className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.delivery_location}
                onChange={e => setFormData({ ...formData, delivery_location: e.target.value })}
                placeholder="Ex: Unidade GNA - Belo Horizonte/MG"
              />
            </div>
          </div>
          <div className="flex gap-4 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => navigate('/demands')}>Cancelar</Button>
            <Button type="submit" className="flex-1">Criar e Notificar Fornecedores</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

const DemandDetails = ({ user }: { user: User }) => {
  const [demand, setDemand] = useState<Demand | null>(null);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [showProposalForm, setShowProposalForm] = useState(false);
  const [proposalData, setProposalData] = useState({
    price: 0,
    lead_time: 0,
    shipping_cost: 0,
    commercial_terms: '',
  });

  const [matchingSuppliers, setMatchingSuppliers] = useState<Supplier[]>([]);

  const { id } = useParams();

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`/api/demands`, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setDemand(data.find((d: any) => d.id === parseInt(id!))));
    
    fetch(`/api/demands/${id}/proposals`, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(setProposals);

    fetch(`/api/demands/${id}/matching`, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(setMatchingSuppliers);
  }, [id]);

  const handleProposalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/proposals', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({ ...proposalData, demand_id: id }),
    });
    if (res.ok) {
      setShowProposalForm(false);
      // Refresh proposals
      fetch(`/api/demands/${id}/proposals`, { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } })
        .then(res => res.json())
        .then(setProposals);
    }
  };

  if (!demand) return null;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/demands" className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <X size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{demand.title}</h1>
            <p className="text-slate-500">ID: #{demand.id} • Criado em {new Date(demand.created_at).toLocaleDateString()}</p>
          </div>
        </div>
        {user.role === 'supplier' && !showProposalForm && (
          <Button onClick={() => setShowProposalForm(true)} className="gap-2">
            <MessageSquare size={18} /> Enviar Proposta
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card title="Descrição Técnica">
            <p className="text-slate-600 whitespace-pre-wrap">{demand.description}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-100">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Quantidade</p>
                <p className="font-semibold text-slate-900">{demand.quantity} unidades</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Urgência</p>
                <Badge variant={demand.urgency === 'high' ? 'danger' : 'info'}>{demand.urgency}</Badge>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Local de Entrega</p>
                <p className="font-semibold text-slate-900">{demand.delivery_location}</p>
              </div>
            </div>
          </Card>

          {user.role !== 'supplier' && (
            <Card title="Fornecedores Sugeridos (Matching)" subtitle="Baseado na categoria e escopo de fornecimento">
              <div className="space-y-4">
                {matchingSuppliers.length > 0 ? matchingSuppliers.map(s => (
                  <div key={s.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-slate-400 border border-slate-200">
                        <Building2 size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{s.trade_name || s.name}</p>
                        <div className="flex items-center gap-1 text-amber-500 text-xs">
                          <Star size={10} fill="currentColor" /> {s.rating.toFixed(1)}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Notificar</Button>
                  </div>
                )) : (
                  <p className="text-sm text-slate-500 italic">Nenhum fornecedor compatível encontrado para esta categoria.</p>
                )}
              </div>
            </Card>
          )}

          {user.role !== 'supplier' && (
            <Card title="Comparativo de Propostas" subtitle={`${proposals.length} propostas recebidas`}>
              {proposals.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="border-b border-slate-100">
                      <tr>
                        <th className="py-3 text-xs font-bold text-slate-400 uppercase">Fornecedor</th>
                        <th className="py-3 text-xs font-bold text-slate-400 uppercase">Preço Unit.</th>
                        <th className="py-3 text-xs font-bold text-slate-400 uppercase">Prazo</th>
                        <th className="py-3 text-xs font-bold text-slate-400 uppercase">Frete</th>
                        <th className="py-3 text-xs font-bold text-slate-400 uppercase">Total</th>
                        <th className="py-3 text-xs font-bold text-slate-400 uppercase">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {proposals.map(prop => (
                        <tr key={prop.id}>
                          <td className="py-4">
                            <p className="font-semibold text-slate-900">{prop.supplier_name}</p>
                            <div className="flex items-center gap-1 text-amber-500 text-xs">
                              <Star size={10} fill="currentColor" /> {prop.supplier_rating?.toFixed(1)}
                            </div>
                          </td>
                          <td className="py-4 font-medium text-slate-900">R$ {prop.price.toLocaleString()}</td>
                          <td className="py-4 text-slate-600">{prop.lead_time} dias</td>
                          <td className="py-4 text-slate-600">R$ {prop.shipping_cost.toLocaleString()}</td>
                          <td className="py-4 font-bold text-indigo-600">R$ {(prop.price * demand.quantity + prop.shipping_cost).toLocaleString()}</td>
                          <td className="py-4">
                            <Button variant="outline" size="sm">Selecionar</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <Clock className="mx-auto text-slate-300 mb-3" size={40} />
                  <p className="text-slate-500">Aguardando propostas dos fornecedores...</p>
                </div>
              )}
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card title="Status da Demanda">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Status Atual</span>
                <Badge variant="success">{demand.status}</Badge>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Solicitação Enviada', done: true },
                  { label: 'Aguardando Propostas', done: proposals.length > 0 },
                  { label: 'Análise de Propostas', done: false },
                  { label: 'Venda Concluída', done: false },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                      step.done ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
                    )}>
                      {step.done ? <CheckCircle size={14} /> : i + 1}
                    </div>
                    <span className={cn('text-sm font-medium', step.done ? 'text-slate-900' : 'text-slate-400')}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {showProposalForm && (
            <Card title="Enviar Proposta">
              <form onSubmit={handleProposalSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Preço Unitário (R$)</label>
                  <input 
                    type="number" 
                    required 
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={proposalData.price}
                    onChange={e => setProposalData({ ...proposalData, price: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Prazo de Entrega (dias)</label>
                  <input 
                    type="number" 
                    required 
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={proposalData.lead_time}
                    onChange={e => setProposalData({ ...proposalData, lead_time: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Custo de Frete (R$)</label>
                  <input 
                    type="number" 
                    required 
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={proposalData.shipping_cost}
                    onChange={e => setProposalData({ ...proposalData, shipping_cost: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Condições Comerciais</label>
                  <textarea 
                    rows={3}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={proposalData.commercial_terms}
                    onChange={e => setProposalData({ ...proposalData, commercial_terms: e.target.value })}
                    placeholder="Pagamento, validade da proposta, etc..."
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="outline" className="flex-1" onClick={() => setShowProposalForm(false)}>Cancelar</Button>
                  <Button type="submit" className="flex-1">Enviar</Button>
                </div>
              </form>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

// Helper for dynamic routing
import { useParams } from 'react-router-dom';
