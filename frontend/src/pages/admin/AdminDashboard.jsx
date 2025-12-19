import React, { useState, useEffect } from 'react';
import { 
    Users, UserPlus, Calendar, Activity, LogOut, 
    FileText, MessageSquare, Search, ClipboardList, 
    Menu, X, ChevronRight, UserCog, Plus, Trash2, Edit2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    
    // Data State
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalDoctors: 0,
        totalPatients: 0,
        totalAppointments: 0
    });
    const [doctors, setDoctors] = useState([]);
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(false);
    
    // Forms
    const [showAddDoctor, setShowAddDoctor] = useState(false);
    const [newDoctor, setNewDoctor] = useState({
        name: '', email: '', password: '', phone: '', specialization: '', experience: '', fees: ''
    });

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Fetch Stats
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const res = await axios.get('http://localhost:5000/api/admin/stats', config);
                setStats(res.data);
            } catch (error) {
                console.error("Error fetching stats:", error);
            }
        };
        fetchStats();
    }, [user, activeTab]);

    // Fetch Doctors when Tab is Doctors
    useEffect(() => {
        if (activeTab === 'Doctors') {
            const fetchDoctors = async () => {
                setLoading(true);
                try {
                    const config = { headers: { Authorization: `Bearer ${user.token}` } };
                    const res = await axios.get('http://localhost:5000/api/doctors', config);
                    setDoctors(res.data);
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            };
            fetchDoctors();
        }
    }, [activeTab, user]);

    // Fetch Patients when Tab is Patients
    useEffect(() => {
         if (activeTab === 'Patients') {
            const fetchPatients = async () => {
                setLoading(true);
                try {
                    const config = { headers: { Authorization: `Bearer ${user.token}` } };
                    const res = await axios.get('http://localhost:5000/api/admin/patients', config);
                    setPatients(res.data);
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            };
            fetchPatients();
        }
    }, [activeTab, user]);


    const handleAddDoctor = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/admin/add-doctor', newDoctor, config);
            setShowAddDoctor(false);
            setNewDoctor({ name: '', email: '', password: '', phone: '', specialization: '', experience: '', fees: '' });
            // Refresh list
            const res = await axios.get('http://localhost:5000/api/doctors', config);
            setDoctors(res.data);
            alert('Doctor Added Successfully');
        } catch (error) {
            console.error(error);
            alert('Failed to add doctor');
        }
    };

    const sidebarItems = [
        { name: 'Dashboard', icon: <Activity size={20} /> },
        { name: 'Doctors', icon: <UserPlus size={20} /> },
        { name: 'Patients', icon: <UserCog size={20} /> },
        { name: 'Appointments', icon: <Calendar size={20} /> },
        { name: 'Reports', icon: <FileText size={20} /> },
    ];

    const managementCards = [
        { title: 'Total Users', count: stats.totalUsers, icon: <Users size={32}/>, color: 'bg-blue-500', link: 'Users' },
        { title: 'Total Doctors', count: stats.totalDoctors, icon: <UserPlus size={32}/>, color: 'bg-indigo-500', link: 'Doctors' },
        { title: 'Appointments', count: stats.totalAppointments, icon: <Calendar size={32}/>, color: 'bg-purple-500', link: 'Appointments' },
        { title: 'Total Patients', count: stats.totalPatients, icon: <UserCog size={32}/>, color: 'bg-green-500', link: 'Patients' },
    ];

    return (
        <div className="page-container flex h-screen overflow-hidden relative">
             {/* Mobile Sidebar Toggle */}
             <button 
                className="md:hidden absolute top-4 left-4 z-50 p-2 bg-indigo-600 text-white rounded-lg"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             >
                 {isSidebarOpen ? <X size={24}/> : <Menu size={24}/>}
             </button>

             {/* Sidebar */}
             <motion.div 
                initial={{ x: -300 }}
                animate={{ x: isSidebarOpen ? 0 : -300 }}
                className={`fixed md:static inset-y-0 left-0 w-72 bg-slate-900 border-r border-white/10 z-40 flex flex-col justify-between p-4 shadow-2xl glass-card backdrop-blur-xl ${!isSidebarOpen && 'hidden md:flex'}`}
             >
                 <div>
                    <div className="flex items-center gap-3 px-4 py-6 mb-6 border-b border-white/10">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <Activity className="text-white"/>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white tracking-wide">HMS Admin</h1>
                            <p className="text-xs text-slate-400">Management System</p>
                        </div>
                    </div>
                    
                    <nav className="space-y-1">
                        {sidebarItems.map((item) => (
                            <div 
                                key={item.name}
                                onClick={() => setActiveTab(item.name)}
                                className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group ${activeTab === item.name ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
                            >
                                <div className="flex items-center gap-3">
                                    {item.icon}
                                    <span className="font-medium">{item.name}</span>
                                </div>
                                {activeTab === item.name && <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
                            </div>
                        ))}
                    </nav>
                 </div>
                 
                 <div className="pt-4 border-t border-white/10">
                     <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-colors">
                         <LogOut size={20}/> 
                         <span className="font-medium">Logout</span>
                     </button>
                 </div>
             </motion.div>

             {/* Main Content */}
             <div className="flex-1 overflow-y-auto relative custom-scrollbar">
                 <header className="sticky top-0 z-30 px-8 py-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg border-b border-gray-200 dark:border-white/5 flex justify-between items-center">
                     <div>
                        <h2 className="text-2xl font-bold text-primary-adaptive">Admin | {activeTab}</h2>
                        <p className="text-sm text-muted-adaptive">Overview & Statistics</p>
                     </div>
                     <div className="flex items-center gap-4">
                         <div className="hidden md:flex flex-col items-end">
                             <span className="text-sm font-bold text-primary-adaptive">Administrator</span>
                             <span className="text-xs text-muted-adaptive">admin@hms.com</span>
                         </div>
                         <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full border-2 border-white dark:border-slate-700 shadow-md"></div>
                     </div>
                 </header>

                 <main className="p-8">
                     <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {activeTab === 'Dashboard' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                                    {managementCards.map((card, index) => (
                                        <motion.div 
                                            key={index}
                                            whileHover={{ y: -5, scale: 1.02 }}
                                            className="glass-card p-6 relative overflow-hidden group cursor-pointer"
                                            onClick={() => setActiveTab(card.link)}
                                        >
                                            <div className="flex flex-col items-center text-center z-10 relative">
                                                <div className={`p-4 rounded-2xl ${card.color} text-white shadow-lg mb-4`}>
                                                    {card.icon}
                                                </div>
                                                <h3 className="text-xl font-bold text-primary-adaptive mb-1">{card.title}</h3>
                                                <p className="text-2xl font-bold text-primary-adaptive">{card.count}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'Doctors' && (
                                <div>
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xl font-bold text-primary-adaptive">Doctors List</h3>
                                        <button onClick={() => setShowAddDoctor(true)} className="btn-primary flex items-center gap-2">
                                            <Plus size={20}/> Add Doctor
                                        </button>
                                    </div>
                                    
                                    {showAddDoctor && (
                                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                                            <div className="glass-card p-8 max-w-lg w-full m-4">
                                                <h2 className="text-2xl font-bold text-primary-adaptive mb-4">Add New Doctor</h2>
                                                <form onSubmit={handleAddDoctor} className="space-y-4">
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <input type="text" placeholder="Full Name" required className="input-adaptive" onChange={e => setNewDoctor({...newDoctor, name: e.target.value})} />
                                                        <input type="email" placeholder="Email" required className="input-adaptive" onChange={e => setNewDoctor({...newDoctor, email: e.target.value})} />
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <input type="password" placeholder="Password" required className="input-adaptive" onChange={e => setNewDoctor({...newDoctor, password: e.target.value})} />
                                                        <input type="text" placeholder="Phone" className="input-adaptive" onChange={e => setNewDoctor({...newDoctor, phone: e.target.value})} />
                                                    </div>
                                                    <input type="text" placeholder="Specialization" required className="input-adaptive" onChange={e => setNewDoctor({...newDoctor, specialization: e.target.value})} />
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <input type="number" placeholder="Experience (yrs)" className="input-adaptive" onChange={e => setNewDoctor({...newDoctor, experience: e.target.value})} />
                                                        <input type="number" placeholder="Consultation Fees" className="input-adaptive" onChange={e => setNewDoctor({...newDoctor, fees: e.target.value})} />
                                                    </div>
                                                    <div className="flex justify-end gap-2 mt-6">
                                                        <button type="button" onClick={() => setShowAddDoctor(false)} className="px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg">Cancel</button>
                                                        <button type="submit" className="btn-primary">Create Doctor</button>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    )}

                                    <div className="glass-card overflow-hidden">
                                        <table className="w-full text-left">
                                            <thead className="bg-gray-50 dark:bg-white/5 border-b border-gray-100 dark:border-white/5">
                                                <tr className="text-muted-adaptive">
                                                    <th className="p-4">Name</th>
                                                    <th className="p-4">Specialization</th>
                                                    <th className="p-4">Email</th>
                                                    <th className="p-4">Fees</th>
                                                    <th className="p-4">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {loading ? <tr><td colSpan="5" className="p-4 text-center">Loading...</td></tr> : 
                                                 doctors.map((doc) => (
                                                    <tr key={doc._id} className="border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 text-primary-adaptive">
                                                        <td className="p-4 font-bold">{doc.user?.name}</td>
                                                        <td className="p-4 bg-indigo-50 dark:bg-indigo-900/10 text-indigo-600 rounded-lg inline-block my-2 mx-4 text-xs font-bold">{doc.specialization}</td>
                                                        <td className="p-4">{doc.user?.email}</td>
                                                        <td className="p-4 font-mono">${doc.fees}</td>
                                                        <td className="p-4">
                                                            <div className="flex gap-2">
                                                                <button className="p-2 hover:bg-blue-100 text-blue-600 rounded"><Edit2 size={16}/></button>
                                                                <button className="p-2 hover:bg-red-100 text-red-600 rounded"><Trash2 size={16}/></button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'Patients' && (
                                <div>
                                    <h3 className="text-xl font-bold text-primary-adaptive mb-6">Patients List</h3>
                                    <div className="glass-card overflow-hidden">
                                        <table className="w-full text-left">
                                            <thead className="bg-gray-50 dark:bg-white/5 border-b border-gray-100 dark:border-white/5">
                                                <tr className="text-muted-adaptive">
                                                    <th className="p-4">Name</th>
                                                    <th className="p-4">Email</th>
                                                    <th className="p-4">Phone</th>
                                                    <th className="p-4">Joined</th>
                                                    <th className="p-4">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {loading ? <tr><td colSpan="5" className="p-4 text-center">Loading...</td></tr> : 
                                                 patients.map((p) => (
                                                    <tr key={p._id} className="border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 text-primary-adaptive">
                                                        <td className="p-4 font-bold">{p.name}</td>
                                                        <td className="p-4">{p.email}</td>
                                                        <td className="p-4">{p.phone || 'N/A'}</td>
                                                        <td className="p-4">{new Date(p.createdAt).toLocaleDateString()}</td>
                                                        <td className="p-4">
                                                            <div className="flex gap-2">
                                                                <button className="p-2 hover:bg-blue-100 text-blue-600 rounded"><Search size={16}/></button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                     </AnimatePresence>
                 </main>
             </div>
        </div>
    );
};

export default AdminDashboard;
