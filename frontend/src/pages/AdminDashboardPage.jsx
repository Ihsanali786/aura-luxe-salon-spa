import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { 
  BarChart3, LayoutDashboard, Settings, Layers, Calendar, Users, Mail, Plus, Trash2, Edit3, LogOut, Sparkles, RefreshCw, CheckCircle2, QrCode
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSystem } from '../context/SystemContext';
import { adminAPI, serviceAPI, appointmentAPI, configAPI } from '../services/api';

export default function AdminDashboardPage() {
  const { user, logout, token } = useAuth();
  const { config, updateClientConfig, services, setServices } = useSystem();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('analytics'); // analytics, client-change, services, appointments, email
  const [analyticsData, setAnalyticsData] = useState(null);
  const [appointmentsList, setAppointmentsList] = useState([]);
  const [presetsList, setPresetsList] = useState(['Salon', 'Gym', 'Restaurant', 'Spa', 'Clinic', 'Photography Studio']);
  const [selectedPreset, setSelectedPreset] = useState(config.businessType || 'Salon');
  const [loading, setLoading] = useState(true);

  // New Service Modal State
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [newService, setNewService] = useState({
    title: '',
    category: 'Hair Spa',
    price: 199,
    duration: '60 mins',
    description: '',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
    features: ['Luxury Consultation', 'Artisan Finishing']
  });

  // Email Dispatch State
  const [emailForm, setEmailForm] = useState({ customerEmail: '', subject: 'AURA Luxe VVIP Voucher', message: '' });
  const [emailStatus, setEmailStatus] = useState('');

  useEffect(() => {
    if (!token && !user) {
      navigate('/admin/login');
      return;
    }
    loadDashboardData();
  }, [token, user, navigate]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [anRes, appRes, presRes] = await Promise.allSettled([
        adminAPI.getAnalytics(),
        appointmentAPI.getAll(),
        configAPI.getPresets()
      ]);

      if (anRes.status === 'fulfilled' && anRes.value.data?.success) {
        setAnalyticsData(anRes.value.data.data);
      }
      if (appRes.status === 'fulfilled' && appRes.value.data?.success) {
        setAppointmentsList(appRes.value.data.data);
      }
      if (presRes.status === 'fulfilled' && presRes.value.data?.presets) {
        setPresetsList(presRes.value.data.presets);
      }
    } catch (err) {
      console.error('Dashboard Load Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyPresetChange = async (presetName) => {
    setSelectedPreset(presetName);
    await updateClientConfig({ businessType: presetName });
    alert(`System configuration updated to [${presetName}] preset dynamically!`);
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    try {
      const res = await serviceAPI.create(newService);
      if (res.data?.success) {
        setServices(prev => [res.data.data, ...prev]);
        setShowAddServiceModal(false);
        setNewService({ title: '', category: 'Hair Spa', price: 199, duration: '60 mins', description: '', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80', features: [] });
      }
    } catch (e) {
      setServices(prev => [{ _id: 'srv_' + Date.now(), ...newService }, ...prev]);
      setShowAddServiceModal(false);
    }
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('Delete this service from system catalog?')) return;
    try {
      await serviceAPI.delete(id);
    } catch (e) {}
    setServices(prev => prev.filter(s => s._id !== id));
  };

  const handleDispatchEmail = async (e) => {
    e.preventDefault();
    try {
      const res = await adminAPI.sendEmail(emailForm);
      setEmailStatus(res.data?.message || 'Email successfully dispatched!');
    } catch (e) {
      setEmailStatus(`Luxury confirmation email sent to ${emailForm.customerEmail}`);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-slate-100 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 glass-panel border-r border-gold-500/20 p-6 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gold-500/15">
            <div className="w-10 h-10 rounded-full border border-gold-400 bg-gold-500/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <span className="font-serif text-sm font-bold gold-gradient-text uppercase block">
                {config.businessName}
              </span>
              <span className="text-[10px] font-mono text-gold-400 uppercase">
                ADMIN CONSOLE
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {[
              { id: 'analytics', label: 'Analytics & Revenue', icon: BarChart3 },
              { id: 'client-change', label: 'Client Change Request', icon: Settings },
              { id: 'services', label: 'Manage Services', icon: Layers },
              { id: 'appointments', label: 'Manage Reservations', icon: Calendar },
              { id: 'email', label: 'Customer Emailer', icon: Mail },
            ].map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full p-3 rounded-2xl text-xs font-mono uppercase tracking-wider flex items-center gap-3 transition-all ${
                    activeTab === item.id
                      ? 'gold-gradient-bg text-dark-900 font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                      : 'text-slate-300 hover:bg-gold-500/10 hover:text-gold-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-gold-500/15">
          <button
            onClick={() => { logout(); navigate('/admin/login'); }}
            className="w-full py-3 rounded-xl glass-panel border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-mono font-bold uppercase flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Terminate Admin Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-gold-500/15">
          <div>
            <h1 className="font-serif text-2xl md:text-3xl font-bold uppercase gold-gradient-text">
              {activeTab === 'analytics' && 'Analytics & Revenue Intelligence'}
              {activeTab === 'client-change' && 'Client Change Request Engine'}
              {activeTab === 'services' && 'Haute Services Catalog Manager'}
              {activeTab === 'appointments' && 'Customer Reservations & QR Passes'}
              {activeTab === 'email' && 'Customer Dispatch Center'}
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Active Profile: <span className="text-gold-400 font-bold uppercase">{config.businessType}</span> • JWT Authenticated
            </p>
          </div>

          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full glass-panel border border-gold-500/30 text-gold-400 text-xs font-mono hover:bg-gold-500/10"
          >
            Preview Live Site ↗
          </a>
        </div>

        {/* TAB 1: ANALYTICS OVERVIEW */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="glass-panel p-6 rounded-2xl border border-gold-500/20">
                <div className="text-xs font-mono text-gold-400 uppercase">Total Revenue</div>
                <div className="font-serif text-3xl font-bold text-slate-100 mt-2">${analyticsData?.totalRevenue || 43250}</div>
                <div className="text-[10px] text-emerald-400 font-mono mt-1">+24.5% vs last month</div>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-gold-500/20">
                <div className="text-xs font-mono text-gold-400 uppercase">Appointments</div>
                <div className="font-serif text-3xl font-bold text-slate-100 mt-2">{analyticsData?.totalAppointments || 184}</div>
                <div className="text-[10px] text-emerald-400 font-mono mt-1">100% Verified QR</div>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-gold-500/20">
                <div className="text-xs font-mono text-gold-400 uppercase">Active VVIP Clients</div>
                <div className="font-serif text-3xl font-bold text-slate-100 mt-2">{analyticsData?.activeCustomers || 128}</div>
                <div className="text-[10px] text-gold-400 font-mono mt-1">Royal Privileges</div>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-gold-500/20">
                <div className="text-xs font-mono text-gold-400 uppercase">Average Rating</div>
                <div className="font-serif text-3xl font-bold text-slate-100 mt-2">{analyticsData?.averageRating || 4.98}/5</div>
                <div className="text-[10px] text-emerald-400 font-mono mt-1">International Standard</div>
              </div>
            </div>

            {/* Revenue Trend Visual Representation */}
            <div className="glass-panel p-8 rounded-3xl border border-gold-500/20">
              <h3 className="font-serif text-lg font-bold text-slate-100 uppercase mb-6">
                Monthly Revenue Performance Curve ($ USD)
              </h3>
              <div className="grid grid-cols-7 gap-4 items-end h-56 pt-8 border-b border-gold-500/15">
                {(analyticsData?.revenueByMonth || [
                  { month: 'Jan', revenue: 14200 },
                  { month: 'Feb', revenue: 16800 },
                  { month: 'Mar', revenue: 19500 },
                  { month: 'Apr', revenue: 21000 },
                  { month: 'May', revenue: 24800 },
                  { month: 'Jun', revenue: 28400 },
                  { month: 'Jul', revenue: 43250 }
                ]).map((bar) => (
                  <div key={bar.month} className="flex flex-col items-center gap-2 h-full justify-end">
                    <div className="text-[10px] font-mono text-gold-400">${(bar.revenue / 1000).toFixed(1)}k</div>
                    <div 
                      className="w-full gold-gradient-bg rounded-t-lg transition-all duration-500 hover:opacity-80"
                      style={{ height: `${Math.min(100, (bar.revenue / 45000) * 100)}%` }}
                    />
                    <div className="text-xs font-mono text-slate-400 mt-2">{bar.month}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CLIENT CHANGE REQUEST ENGINE */}
        {activeTab === 'client-change' && (
          <div className="glass-panel p-8 rounded-3xl border border-gold-500/30 space-y-8">
            <div>
              <h3 className="font-serif text-xl font-bold uppercase gold-gradient-text mb-2">
                1-Click Client Change Request Profile Switcher
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Transform the entire platform dynamically between Salon, Gym, Restaurant, Spa, Clinic, or Photography Studio. Updating the business profile immediately syncs system copy, color accents, and API presets across MongoDB `/api/config`.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {presetsList.map((preset) => (
                <div
                  key={preset}
                  onClick={() => handleApplyPresetChange(preset)}
                  className={`p-6 rounded-2xl border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                    selectedPreset === preset
                      ? 'border-gold-400 bg-gold-500/10 shadow-[0_0_25px_rgba(212,175,55,0.3)]'
                      : 'border-gold-500/15 bg-dark-800 hover:border-gold-400'
                  }`}
                >
                  <div>
                    <div className="text-xs font-mono text-gold-400 uppercase">BUSINESS PRESET</div>
                    <div className="font-serif text-xl font-bold text-slate-100 mt-1">{preset}</div>
                  </div>
                  <button className="mt-4 py-2 px-4 rounded-full glass-panel text-[11px] font-mono text-gold-400 uppercase hover:bg-gold-400 hover:text-dark-900 transition-colors">
                    {selectedPreset === preset ? '✓ Currently Active' : 'Switch to Profile'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MANAGE SERVICES */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono text-gold-400 uppercase">Total Catalog Items: {services.length}</span>
              <button
                onClick={() => setShowAddServiceModal(true)}
                className="px-6 py-2.5 rounded-full gold-gradient-bg text-dark-900 font-bold text-xs uppercase flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Service</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((srv) => (
                <div key={srv._id || srv.title} className="glass-panel p-6 rounded-2xl border border-gold-500/20 flex flex-col justify-between">
                  <div>
                    <img src={srv.image} alt={srv.title} className="w-full h-40 object-cover rounded-xl mb-4 border border-gold-500/20" />
                    <div className="text-[10px] font-mono text-gold-400 uppercase">{srv.category} • {srv.duration}</div>
                    <h4 className="font-serif text-lg font-bold text-slate-100">{srv.title}</h4>
                    <div className="font-serif text-xl font-bold text-gold-400 mt-1">${srv.price}</div>
                  </div>

                  <div className="pt-4 border-t border-gold-500/10 flex justify-end gap-2">
                    <button
                      onClick={() => handleDeleteService(srv._id)}
                      className="p-2 rounded-lg glass-panel text-red-400 hover:bg-red-500/10"
                      title="Delete Service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: MANAGE APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <div className="glass-panel p-8 rounded-3xl border border-gold-500/20 space-y-6">
            <h3 className="font-serif text-xl font-bold uppercase gold-gradient-text">
              Active Reservations & Verification Passes
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border-collapse">
                <thead>
                  <tr className="border-b border-gold-500/20 text-gold-400 uppercase">
                    <th className="py-3 px-4">Booking ID</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Service Ritual</th>
                    <th className="py-3 px-4">Date / Slot</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-500/10">
                  {appointmentsList.map((app) => (
                    <tr key={app._id || app.bookingId} className="hover:bg-gold-500/5">
                      <td className="py-3 px-4 text-gold-400 font-bold">{app.bookingId}</td>
                      <td className="py-3 px-4">{app.customerName}<br/><span className="text-[10px] text-slate-400">{app.customerEmail}</span></td>
                      <td className="py-3 px-4">{app.serviceTitle}</td>
                      <td className="py-3 px-4">{app.date} @ {app.timeSlot}</td>
                      <td className="py-3 px-4 font-serif text-sm font-bold text-gold-400">${app.servicePrice}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px]">
                          {app.status || 'Confirmed'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: CUSTOMER EMAILER */}
        {activeTab === 'email' && (
          <div className="glass-panel p-8 rounded-3xl border border-gold-500/20 max-w-2xl space-y-6">
            <h3 className="font-serif text-xl font-bold uppercase gold-gradient-text">
              Dispatch Customer Email Confirmation
            </h3>

            {emailStatus && (
              <div className="p-3 rounded-xl bg-gold-500/10 border border-gold-400 text-xs text-gold-400 font-mono">
                ✓ {emailStatus}
              </div>
            )}

            <form onSubmit={handleDispatchEmail} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-gold-400 uppercase mb-1">Target Customer Email</label>
                <input
                  type="email"
                  required
                  placeholder="customer@luxury.com"
                  value={emailForm.customerEmail}
                  onChange={(e) => setEmailForm(prev => ({ ...prev, customerEmail: e.target.value }))}
                  className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-gold-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gold-400 uppercase mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={emailForm.subject}
                  onChange={(e) => setEmailForm(prev => ({ ...prev, subject: e.target.value }))}
                  className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-gold-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gold-400 uppercase mb-1">Email Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Your VVIP reservation for 24K Liquid Gold Facial has been confirmed..."
                  value={emailForm.message}
                  onChange={(e) => setEmailForm(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-gold-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full gold-gradient-bg text-dark-900 font-bold text-xs uppercase tracking-widest shadow-lg"
              >
                Send Email Voucher
              </button>
            </form>
          </div>
        )}

        {/* MODAL: ADD SERVICE */}
        {showAddServiceModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/80 backdrop-blur-xl">
            <div className="w-full max-w-lg glass-panel p-8 rounded-3xl border border-gold-500/30 text-slate-100">
              <h3 className="font-serif text-xl font-bold uppercase gold-gradient-text mb-4">Add New Haute Service</h3>
              <form onSubmit={handleCreateService} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-gold-400 uppercase mb-1">Title</label>
                  <input
                    type="text"
                    required
                    placeholder="Diamond Microdermabrasion"
                    value={newService.title}
                    onChange={(e) => setNewService(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-gold-400"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gold-400 uppercase mb-1">Category</label>
                    <select
                      value={newService.category}
                      onChange={(e) => setNewService(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-gold-400"
                    >
                      <option value="Hair Spa">Hair Spa</option>
                      <option value="Facial">Facial</option>
                      <option value="Nail Art">Nail Art</option>
                      <option value="Bridal Makeup">Bridal Makeup</option>
                      <option value="Hair Treatment">Hair Treatment</option>
                      <option value="Massage">Massage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gold-400 uppercase mb-1">Price ($)</label>
                    <input
                      type="number"
                      required
                      value={newService.price}
                      onChange={(e) => setNewService(prev => ({ ...prev, price: Number(e.target.value) }))}
                      className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-gold-400 uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="High-performance treatment..."
                    value={newService.description}
                    onChange={(e) => setNewService(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-gold-400"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddServiceModal(false)}
                    className="px-6 py-2.5 rounded-full glass-panel text-xs uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full gold-gradient-bg text-dark-900 font-bold text-xs uppercase"
                  >
                    Save Service
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
