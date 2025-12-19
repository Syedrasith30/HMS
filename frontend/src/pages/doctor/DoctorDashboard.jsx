import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
    Calendar, Clock, User, Activity, Search, 
    Settings, LogOut, Menu, X, ChevronRight, 
    Users, Phone, Mail, Edit, Save, Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const DoctorDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Data State
    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]); // For managing patients
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    
    // Search State
    const [searchQuery, setSearchQuery] = useState('');

    // Profile State
    const [profile, setProfile] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        confirmPassword: ''
    });
    const [profileMsg, setProfileMsg] = useState('');

    // Patient Form State
    const [editingPatient, setEditingPatient] = useState(null); // Patient being edited
    const [isAddingPatient, setIsAddingPatient] = useState(false);
    const [patientForm, setPatientForm] = useState({ name: '', email: '', phone: '', password: '' });

    const fetchAppointments = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/appointments/doctor', config);
            setAppointments(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Helper: Filter appointments
    const todayAppointments = appointments.filter(a => new Date(a.date).toLocaleDateString() === new Date().toLocaleDateString());
    const onlineAppointments = appointments.filter(a => a.status === 'approved'); // Assuming 'online' means approved/active for now

    // Search Patients
    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get(`http://localhost:5000/api/users/search?keyword=${searchQuery}`, config);
            setSearchResults(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Add Patient
    const handleAddPatient = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            // Using standard register route (admins/public use it, doctors can too maybe? or a specific route)
            // For now, let's use the register endpoint. Doctors registering patients might need a simplified flow or the same one.
            await axios.post('http://localhost:5000/api/users', { ...patientForm, role: 'patient' }, config);
            alert('Patient Added Successfully');
            setIsAddingPatient(false);
            setPatientForm({ name: '', email: '', phone: '', password: '' });
        } catch (error) {
            alert('Error adding patient');
        }
    };

    // Update Patient
    const handleUpdatePatient = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/users/patient/${editingPatient._id}`, patientForm, config);
            alert('Patient Updated Successfully');
            setEditingPatient(null);
            setPatientForm({ name: '', email: '', phone: '', password: '' });
            // Refresh search if active
            if (searchQuery) handleSearch(e);
        } catch (error) {
            alert('Error updating patient');
        }
    };
    
    const startEdit = (patient) => {
        setEditingPatient(patient);
        setPatientForm({ name: patient.name, email: patient.email, phone: patient.phone || '', password: '' });
    };

    // Profile Update
    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        if(profile.password !== profile.confirmPassword) {
            setProfileMsg('Passwords do not match');
            return;
        }
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put('http://localhost:5000/api/users/profile', {
                name: profile.name,
                email: profile.email,
                password: profile.password
            }, config);
            setProfileMsg('Profile Updated Successfully');
        } catch (error) {
            setProfileMsg('Update failed');
        }
    };

    const sidebarItems = [
        { name: 'Dashboard', icon: <Activity size={20} /> },
        { name: 'Appointment History', icon: <Calendar size={20} /> },
        { name: 'Patients', icon: <Users size={20} /> },
        { name: 'Search', icon: <Search size={20} /> },
        { name: 'Profile', icon: <Settings size={20} /> },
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
                            <h1 className="text-xl font-bold text-white tracking-wide">Doctor Portal</h1>
                            <p className="text-xs text-slate-400">Dr. {user?.name.split(' ')[0]}</p>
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
                        <h2 className="text-2xl font-bold text-primary-adaptive">{activeTab}</h2>
                        <p className="text-sm text-muted-adaptive">Medical Dashboard</p>
                     </div>
                     <div className="flex items-center gap-4">
                         <div className="hidden md:flex flex-col items-end">
                             <span className="text-sm font-bold text-primary-adaptive">{user?.name}</span>
                             <span className="text-xs text-muted-adaptive">MD-Specialist</span>
                         </div>
                         <div className="w-10 h-10 bg-indigo-600 rounded-full border-2 border-white dark:border-slate-700 shadow-md flex items-center justify-center text-white font-bold">
                             {user?.name?.charAt(0)}
                         </div>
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
                            {/* DASHBOARD */}
                            {activeTab === 'Dashboard' && (
                                <div className="space-y-8">
                                    {/* Stats */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="glass-card p-6 border-l-4 border-blue-500">
                                            <h3 className="text-sm font-medium text-muted-adaptive">Online Appointments</h3>
                                            <p className="text-3xl font-bold text-primary-adaptive mt-2">{onlineAppointments.length}</p>
                                        </div>
                                        <div className="glass-card p-6 border-l-4 border-purple-500">
                                            <h3 className="text-sm font-medium text-muted-adaptive">Total Patients Seen</h3>
                                            <p className="text-3xl font-bold text-primary-adaptive mt-2">{new Set(appointments.map(a => a.patient._id)).size}</p>
                                        </div>
                                        <div className="glass-card p-6 border-l-4 border-green-500">
                                            <h3 className="text-sm font-medium text-muted-adaptive">Today's Visits</h3>
                                            <p className="text-3xl font-bold text-primary-adaptive mt-2">{todayAppointments.length}</p>
                                        </div>
                                    </div>

                                    {/* Recent Activity / Online Appointments */}
                                    <div className="glass-card p-6">
                                        <h3 className="text-lg font-bold text-primary-adaptive mb-4">Upcoming / Online Appointments</h3>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left">
                                                <thead>
                                                    <tr className="text-muted-adaptive text-sm border-b border-gray-200 dark:border-white/5">
                                                        <th className="pb-3">Patient</th>
                                                        <th className="pb-3">Date</th>
                                                        <th className="pb-3">Time</th>
                                                        <th className="pb-3">Reason</th>
                                                        <th className="pb-3">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {onlineAppointments.slice(0, 5).map(apt => (
                                                        <tr key={apt._id} className="border-b border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5">
                                                            <td className="py-3 font-medium text-primary-adaptive">{apt.patient.name}</td>
                                                            <td className="py-3 text-muted-adaptive">{new Date(apt.date).toLocaleDateString()}</td>
                                                            <td className="py-3 text-muted-adaptive">{apt.time}</td>
                                                            <td className="py-3 text-muted-adaptive truncate max-w-xs">{apt.reason}</td>
                                                            <td className="py-3">
                                                                <button className="text-indigo-600 hover:text-indigo-800 font-bold text-sm">Join Call</button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    {onlineAppointments.length === 0 && (
                                                        <tr><td colSpan="5" className="text-center py-4 text-muted-adaptive">No upcoming approved appointments.</td></tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* APPOINTMENT HISTORY */}
                            {activeTab === 'Appointment History' && (
                                <div className="glass-card p-6">
                                    <h3 className="text-lg font-bold text-primary-adaptive mb-4">All Patient Appointments</h3>
                                    <div className="space-y-4">
                                        {appointments.map(apt => (
                                            <div key={apt._id} className="p-4 rounded-xl border border-gray-200 dark:border-white/5 bg-gray-50/50 dark:bg-white/5 flex justify-between items-center">
                                                <div>
                                                    <p className="font-bold text-primary-adaptive">{apt.patient.name} <span className="text-xs font-normal text-muted-adaptive">({apt.patient.email})</span></p>
                                                    <p className="text-sm text-muted-adaptive">{new Date(apt.date).toLocaleDateString()} at {apt.time}</p>
                                                    <p className="text-sm text-muted-adaptive italic">"{apt.reason}"</p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize 
                                                    ${apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                                                      apt.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {apt.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* PATIENTS (Manage Add/Update) */}
                            {activeTab === 'Patients' && (
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-xl font-bold text-primary-adaptive">Patient Management</h3>
                                        <button onClick={() => setIsAddingPatient(!isAddingPatient)} className="btn-primary flex items-center gap-2">
                                            <Plus size={18}/> {isAddingPatient ? 'Close Form' : 'Add New Patient'}
                                        </button>
                                    </div>

                                    <AnimatePresence>
                                        {(isAddingPatient || editingPatient) && (
                                            <motion.div 
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="glass-card p-6 bg-indigo-50/50 dark:bg-indigo-900/10"
                                            >
                                                <h4 className="font-bold text-primary-adaptive mb-4">{editingPatient ? 'Edit Patient' : 'Register New Patient'}</h4>
                                                <form onSubmit={editingPatient ? handleUpdatePatient : handleAddPatient} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <input type="text" placeholder="Full Name" value={patientForm.name} onChange={e => setPatientForm({...patientForm, name: e.target.value})} className="input-adaptive" required />
                                                    <input type="email" placeholder="Email" value={patientForm.email} onChange={e => setPatientForm({...patientForm, email: e.target.value})} className="input-adaptive" required />
                                                    <input type="text" placeholder="Phone" value={patientForm.phone} onChange={e => setPatientForm({...patientForm, phone: e.target.value})} className="input-adaptive" />
                                                    {!editingPatient && (
                                                        <input type="password" placeholder="Password" value={patientForm.password} onChange={e => setPatientForm({...patientForm, password: e.target.value})} className="input-adaptive" required />
                                                    )}
                                                    <div className="md:col-span-2 flex justify-end gap-2">
                                                        <button type="button" onClick={() => { setEditingPatient(null); setIsAddingPatient(false); setPatientForm({name:'',email:'',phone:'',password:''}) }} className="px-4 py-2 text-red-500 hover:bg-red-50 rounded">Cancel</button>
                                                        <button type="submit" className="btn-primary">Save Patient</button>
                                                    </div>
                                                </form>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="glass-card p-12 text-center text-muted-adaptive">
                                        <Users size={48} className="mx-auto mb-4 opacity-20"/>
                                        <p>Use the <b>Search</b> tab to find and manage specific patients, or click "Add New Patient" above to register someone new.</p>
                                    </div>
                                </div>
                            )}

                            {/* SEARCH */}
                            {activeTab === 'Search' && (
                                <div className="space-y-6">
                                     <div className="glass-card p-6 flex gap-4">
                                         <input 
                                            type="text" 
                                            placeholder="Search by Name or Mobile Number..." 
                                            className="input-adaptive flex-1"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                         />
                                         <button onClick={handleSearch} className="btn-primary" disabled={loading}>
                                             {loading ? 'Searching...' : <Search size={20}/>}
                                         </button>
                                     </div>

                                     <div className="space-y-4">
                                         {searchResults.length > 0 ? (
                                             searchResults.map(p => (
                                                 <motion.div 
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    key={p._id} 
                                                    className="glass-card p-4 flex justify-between items-center"
                                                 >
                                                     <div className="flex items-center gap-4">
                                                         <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">{p.name[0]}</div>
                                                         <div>
                                                             <p className="font-bold text-primary-adaptive">{p.name}</p>
                                                             <p className="text-sm text-muted-adaptive flex items-center gap-2">
                                                                 <Mail size={12}/> {p.email} 
                                                                 {p.phone && <><Phone size={12} className="ml-2"/> {p.phone}</>}
                                                             </p>
                                                         </div>
                                                     </div>
                                                     <button onClick={() => { setActiveTab('Patients'); startEdit(p); }} className="text-indigo-600 hover:text-indigo-800 font-bold text-sm flex items-center gap-1">
                                                         <Edit size={16}/> Edit Profile
                                                     </button>
                                                 </motion.div>
                                             ))
                                         ) : searchQuery && !loading ? (
                                             <p className="text-center text-muted-adaptive">No patients found matching "{searchQuery}"</p>
                                         ) : null}
                                     </div>
                                </div>
                            )}

                            {/* PROFILE */}
                            {activeTab === 'Profile' && (
                                 <div className="max-w-xl mx-auto glass-card p-8">
                                    <h3 className="text-xl font-bold text-primary-adaptive mb-6 flex items-center gap-2">
                                        <Settings size={20}/> Doctor Profile Settings
                                    </h3>
                                    {profileMsg && (
                                        <div className={`p-3 rounded mb-4 text-sm ${profileMsg.includes('failed') || profileMsg.includes('match') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                            {profileMsg}
                                        </div>
                                    )}
                                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-primary-adaptive">Full Name</label>
                                            <input 
                                                type="text" 
                                                value={profile.name} 
                                                onChange={(e) => setProfile({...profile, name: e.target.value})}
                                                className="input-adaptive w-full"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-primary-adaptive">Email Address</label>
                                            <input 
                                                type="email" 
                                                value={profile.email} 
                                                onChange={(e) => setProfile({...profile, email: e.target.value})}
                                                className="input-adaptive w-full"
                                            />
                                        </div>
                                        <div className="pt-4 border-t border-gray-200 dark:border-white/10">
                                            <h4 className="font-bold text-primary-adaptive mb-4 text-sm">Change Password</h4>
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="block text-sm font-medium mb-1 text-primary-adaptive">New Password</label>
                                                    <input 
                                                        type="password" 
                                                        value={profile.password} 
                                                        onChange={(e) => setProfile({...profile, password: e.target.value})}
                                                        className="input-adaptive w-full"
                                                        placeholder="Leave blank to keep current"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium mb-1 text-primary-adaptive">Confirm New Password</label>
                                                    <input 
                                                        type="password" 
                                                        value={profile.confirmPassword} 
                                                        onChange={(e) => setProfile({...profile, confirmPassword: e.target.value})}
                                                        className="input-adaptive w-full"
                                                        placeholder="Confirm new password"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <button type="submit" className="btn-primary w-full mt-6">Update Profile</button>
                                    </form>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>
                 </main>
            </div>
        </div>
    );
};

export default DoctorDashboard;
