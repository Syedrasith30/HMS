import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
    Calendar, Plus, Clock, User, Activity, FileText, 
    Settings, LogOut, Menu, X, ChevronRight, Lock, Phone, Mail, Video 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import VideoConsultationPanel from './VideoConsultationPanel';

const PatientDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Data State
    const [doctors, setDoctors] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    
    // Booking Form State
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [reason, setReason] = useState('');
    const [bookingMsg, setBookingMsg] = useState('');
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    // Profile State
    const [profile, setProfile] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        confirmPassword: ''
    });
    const [profileMsg, setProfileMsg] = useState('');

    const fetchDoctors = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/doctors', config);
            setDoctors(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchAppointments = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/appointments/my', config);
            setAppointments(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchDoctors();
        fetchAppointments();
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleBook = async (e) => {
        e.preventDefault();
        setBookingMsg('');
        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/appointments', {
                doctorId: selectedDoctor,
                date,
                time,
                reason
            }, config);
            setBookingMsg('Appointment booked successfully!');
            fetchAppointments();
            setSelectedDoctor('');
            setDate('');
            setTime('');
            setReason('');
            // Optional: redirect to history?
        } catch (error) {
            setBookingMsg('Error booking appointment');
        } finally {
            setLoading(false);
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        if(profile.password !== profile.confirmPassword) {
            setProfileMsg('Passwords do not match');
            return;
        }
        
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.put('http://localhost:5000/api/users/profile', {
                name: profile.name,
                email: profile.email,
                password: profile.password
            }, config);

            setProfileMsg('Profile Updated Successfully');
            // Update local context if needed, but usually re-login is safer or update local storage
        } catch (error) {
            setProfileMsg(error.response?.data?.message || 'Update failed');
        }
    };

    const sidebarItems = [
        { name: 'Dashboard', icon: <Activity size={20} /> },
        { name: 'Book Appointment', icon: <Plus size={20} /> },
        { name: 'Appointment History', icon: <Calendar size={20} /> },
        { name: 'Online Consultation', icon: <Video size={20} /> },
        { name: 'Medical History', icon: <FileText size={20} /> },
        { name: 'Profile', icon: <User size={20} /> },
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
                            <User className="text-white"/>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white tracking-wide">Patient Portal</h1>
                            <p className="text-xs text-slate-400">Welcome, {user?.name.split(' ')[0]}</p>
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
                        <p className="text-sm text-muted-adaptive">Manage your health journey</p>
                     </div>
                     <div className="flex items-center gap-4">
                         <div className="hidden md:flex flex-col items-end">
                             <span className="text-sm font-bold text-primary-adaptive">{user?.name}</span>
                             <span className="text-xs text-muted-adaptive">Patient ID: #{user?._id?.slice(-6)}</span>
                         </div>
                         <div className="w-10 h-10 bg-gradient-to-tr from-green-500 to-blue-500 rounded-full border-2 border-white dark:border-slate-700 shadow-md flex items-center justify-center text-white font-bold">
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
                            {/* DASHBOARD OVERVIEW */}
                            {activeTab === 'Dashboard' && (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="glass-card p-6 border-l-4 border-indigo-500">
                                            <h3 className="text-muted-adaptive text-sm font-medium">Total Appointments</h3>
                                            <p className="text-2xl font-bold text-primary-adaptive mt-2">{appointments.length}</p>
                                        </div>
                                        <div className="glass-card p-6 border-l-4 border-green-500">
                                            <h3 className="text-muted-adaptive text-sm font-medium">Upcoming</h3>
                                            <p className="text-2xl font-bold text-primary-adaptive mt-2">
                                                {appointments.filter(a => new Date(a.date) >= new Date()).length}
                                            </p>
                                        </div>
                                        <div className="glass-card p-6 border-l-4 border-purple-500">
                                            <h3 className="text-muted-adaptive text-sm font-medium">Doctors Visited</h3>
                                            <p className="text-2xl font-bold text-primary-adaptive mt-2">
                                                {new Set(appointments.map(a => a.doctor._id)).size}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="glass-card p-6">
                                        <h3 className="text-lg font-bold text-primary-adaptive mb-4">Latest Appointments</h3>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left">
                                                <thead>
                                                    <tr className="text-muted-adaptive text-sm border-b border-gray-200 dark:border-white/5">
                                                        <th className="pb-3">Doctor</th>
                                                        <th className="pb-3">Date</th>
                                                        <th className="pb-3">Time</th>
                                                        <th className="pb-3">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="text-sm">
                                                    {appointments.slice(0, 5).map(apt => (
                                                        <tr key={apt._id} className="border-b border-gray-100 dark:border-white/5 last:border-0 hover:bg-gray-50 dark:hover:bg-white/5">
                                                            <td className="py-3 font-medium text-primary-adaptive">{apt.doctor.user.name}</td>
                                                            <td className="py-3 text-muted-adaptive">{new Date(apt.date).toLocaleDateString()}</td>
                                                            <td className="py-3 text-muted-adaptive">{apt.time}</td>
                                                            <td className="py-3">
                                                                <span className={`px-2 py-1 rounded text-xs font-bold capitalize 
                                                                    ${apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                                                                    apt.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                                    {apt.status}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                            {appointments.length === 0 && <p className="text-center text-muted-adaptive py-4">No recent appointments</p>}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* BOOK APPOINTMENT */}
                            {activeTab === 'Book Appointment' && (
                                <div className="max-w-2xl mx-auto glass-card p-8">
                                    <h3 className="text-xl font-bold text-primary-adaptive mb-6">Schedule a Visit</h3>
                                    {bookingMsg && (
                                        <div className={`p-3 rounded mb-4 text-sm ${bookingMsg.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                            {bookingMsg}
                                        </div>
                                    )}
                                    <form onSubmit={handleBook} className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-primary-adaptive">Choose Specialist</label>
                                            <select 
                                                value={selectedDoctor} 
                                                onChange={(e) => setSelectedDoctor(e.target.value)}
                                                className="input-adaptive w-full"
                                                required
                                            >
                                                <option value="">Select a Doctor</option>
                                                {doctors.map(doc => (
                                                    <option key={doc._id} value={doc._id}>
                                                        {doc.user.name} - {doc.specialization} (${doc.fees})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium mb-1 text-primary-adaptive">Date</label>
                                                <input 
                                                    type="date" 
                                                    value={date} 
                                                    onChange={(e) => setDate(e.target.value)}
                                                    className="input-adaptive w-full"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-1 text-primary-adaptive">Time</label>
                                                <select 
                                                    value={time}
                                                    onChange={(e) => setTime(e.target.value)}
                                                    className="input-adaptive w-full"
                                                    required
                                                >
                                                    <option value="">Select Time</option>
                                                    <option value="09:00">09:00 AM</option>
                                                    <option value="10:00">10:00 AM</option>
                                                    <option value="11:00">11:00 AM</option>
                                                    <option value="14:00">02:00 PM</option>
                                                    <option value="15:00">03:00 PM</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-primary-adaptive">Reason for Visit</label>
                                            <textarea 
                                                rows="3"
                                                value={reason} 
                                                onChange={(e) => setReason(e.target.value)}
                                                className="input-adaptive w-full"
                                                placeholder="Describe your symptoms..."
                                            ></textarea>
                                        </div>
                                        <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                                            {loading ? 'Processing...' : 'Confirm Booking'}
                                        </button>
                                    </form>
                                </div>
                            )}

                            {/* APPOINTMENT HISTORY */}
                            {activeTab === 'Appointment History' && (
                                <div className="glass-card p-6">
                                     <div className="space-y-4">
                                        {appointments.length === 0 ? (
                                            <p className="text-center text-muted-adaptive py-8">No appointment history available.</p>
                                        ) : (
                                            appointments.map(apt => (
                                                <div key={apt._id} className="flex flex-col md:flex-row justify-between items-center p-4 rounded-xl border border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition">
                                                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                                                        <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-lg">
                                                            {new Date(apt.date).getDate()}
                                                        </div>
                                                        <div>
                                                            <h4 className="font-bold text-lg text-primary-adaptive">{apt.doctor.user.name}</h4>
                                                            <p className="text-sm text-muted-adaptive">{apt.doctor.specialization} • {apt.time}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize 
                                                            ${apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                                                            apt.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                            {apt.status}
                                                        </span>
                                                        <button 
                                                            onClick={() => setSelectedAppointment(apt)}
                                                            className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold hover:underline"
                                                        >
                                                            View Details
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                     </div>
                                </div>
                            )}

                            {/* ONLINE CONSULTATION */}
                            {activeTab === 'Online Consultation' && (
                                <VideoConsultationPanel user={user} />
                            )}

                            {/* MEDICAL HISTORY (Placeholder as we don't have separate medical records yet) */}
                            {activeTab === 'Medical History' && (
                                <div className="glass-card p-6 min-h-[400px]">
                                    <div className="flex items-center gap-4 mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-700 dark:text-blue-300">
                                        <FileText size={24}/>
                                        <p>You can view your past completed appointments and prescriptions here.</p>
                                    </div>
                                    <div className="space-y-4">
                                        {/* Filter for completed appointments */}
                                        {appointments.filter(a => a.status === 'completed' || a.status === 'approved').map(apt => (
                                            <div key={apt._id} className="p-6 border border-gray-200 dark:border-gray-700 rounded-xl">
                                                <div className="flex justify-between mb-4">
                                                    <h4 className="font-bold text-primary-adaptive">{apt.doctor.specialization} Checkup</h4>
                                                    <span className="text-sm text-muted-adaptive">{new Date(apt.date).toLocaleDateString()}</span>
                                                </div>
                                                <p className="text-muted-adaptive text-sm mb-2"><span className="font-semibold text-primary-adaptive">Doctor:</span> {apt.doctor.user.name}</p>
                                                <p className="text-muted-adaptive text-sm"><span className="font-semibold text-primary-adaptive">Diagnosis/Notes:</span> Routine checkup completed. Patient advised to rest.</p>
                                            </div>
                                        ))}
                                        {appointments.filter(a => a.status === 'completed' || a.status === 'approved').length === 0 && (
                                            <p className="text-center text-muted-adaptive">No medical records found.</p>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* PROFILE */}
                            {activeTab === 'Profile' && (
                                <div className="max-w-xl mx-auto glass-card p-8">
                                    <h3 className="text-xl font-bold text-primary-adaptive mb-6 flex items-center gap-2">
                                        <Settings size={20}/> Account Settings
                                    </h3>
                                    {profileMsg && (
                                        <div className={`p-3 rounded mb-4 text-sm ${profileMsg.includes('failed') || profileMsg.includes('match') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                            {profileMsg}
                                        </div>
                                    )}
                                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-primary-adaptive">Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-3 text-muted-adaptive" size={18} />
                                                <input 
                                                    type="text" 
                                                    value={profile.name} 
                                                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                                                    className="input-adaptive pl-10 w-full"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-primary-adaptive">Email Address</label>
                                            <div className="relative">
                                                <Mail className="absolute left-3 top-3 text-muted-adaptive" size={18} />
                                                <input 
                                                    type="email" 
                                                    value={profile.email} 
                                                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                                                    className="input-adaptive pl-10 w-full"
                                                />
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t border-gray-200 dark:border-white/10">
                                            <h4 className="font-bold text-primary-adaptive mb-4 text-sm">Change Password</h4>
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="block text-sm font-medium mb-1 text-primary-adaptive">New Password</label>
                                                    <div className="relative">
                                                        <Lock className="absolute left-3 top-3 text-muted-adaptive" size={18} />
                                                        <input 
                                                            type="password" 
                                                            value={profile.password} 
                                                            onChange={(e) => setProfile({...profile, password: e.target.value})}
                                                            className="input-adaptive pl-10 w-full"
                                                            placeholder="Leave blank to keep current"
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium mb-1 text-primary-adaptive">Confirm New Password</label>
                                                    <div className="relative">
                                                        <Lock className="absolute left-3 top-3 text-muted-adaptive" size={18} />
                                                        <input 
                                                            type="password" 
                                                            value={profile.confirmPassword} 
                                                            onChange={(e) => setProfile({...profile, confirmPassword: e.target.value})}
                                                            className="input-adaptive pl-10 w-full"
                                                            placeholder="Confirm new password"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <button type="submit" className="btn-primary w-full mt-6">Update Profile</button>
                                    </form>
                                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-white/10">
                                         <p className="text-sm text-center text-muted-adaptive">Need to recover your password? <a href="#" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Reset here</a></p>
                                    </div>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>

                    {/* Appointment Details Modal */}
                    <AnimatePresence>
                        {selectedAppointment && (
                            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setSelectedAppointment(null)}
                                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                                />
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                    className="relative bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-white/10 overflow-hidden"
                                >
                                    <button 
                                        onClick={() => setSelectedAppointment(null)}
                                        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition text-muted-adaptive"
                                    >
                                        <X size={20} />
                                    </button>
                                    
                                    <div className="mb-6">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                                                <Calendar size={32} />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-primary-adaptive">Appointment Details</h3>
                                                <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider
                                                    ${selectedAppointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                                                    selectedAppointment.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {selectedAppointment.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="p-4 bg-gray-50 dark:bg-slate-900/50 rounded-xl space-y-3">
                                            <div className="flex justify-between">
                                                <span className="text-muted-adaptive text-sm">Doctor</span>
                                                <span className="font-semibold text-primary-adaptive text-right">{selectedAppointment.doctor.user.name}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-adaptive text-sm">Specialization</span>
                                                <span className="font-semibold text-primary-adaptive text-right">{selectedAppointment.doctor.specialization}</span>
                                            </div>
                                            <div className="border-t border-gray-200 dark:border-white/10 my-2"></div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-adaptive text-sm">Date</span>
                                                <span className="font-semibold text-primary-adaptive text-right">{new Date(selectedAppointment.date).toLocaleDateString()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-adaptive text-sm">Time</span>
                                                <span className="font-semibold text-primary-adaptive text-right">{selectedAppointment.time}</span>
                                            </div>
                                        </div>

                                        <div>
                                            <h5 className="font-bold text-primary-adaptive mb-2 text-sm">Consultation Reason</h5>
                                            <p className="text-sm text-muted-adaptive bg-gray-50 dark:bg-slate-900/50 p-3 rounded-lg border border-gray-100 dark:border-white/5">
                                                {selectedAppointment.reason || "No specific reason provided."}
                                            </p>
                                        </div>
                                        
                                        <div className="flex justify-between items-center pt-2">
                                            <span className="text-muted-adaptive text-sm">Consultation Fee</span>
                                            <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">${selectedAppointment.doctor.fees}</span>
                                        </div>
                                    </div>

                                    <div className="mt-8">
                                        <button 
                                            onClick={() => setSelectedAppointment(null)}
                                            className="btn-primary w-full py-3"
                                        >
                                            Close
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        )}
                    </AnimatePresence>
                 </main>
            </div>
        </div>
    );
};

export default PatientDashboard;
