import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, User, Stethoscope, ShieldCheck, HeartPulse, Brain, Bone, Pill, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const [selectedService, setSelectedService] = React.useState(null);

    const scrollToLogin = () => {
        document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="page-container overflow-x-hidden relative">
            {/* Background Blobs */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden fixed">
                 <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-3xl animate-blob dark:bg-purple-900/20"></div>
                 <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-indigo-500/20 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-3xl animate-blob animation-delay-2000 dark:bg-indigo-900/20"></div>
                 <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-3xl animate-blob animation-delay-4000 dark:bg-blue-900/20"></div>
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 glass-card m-4 px-6 py-4 flex justify-between items-center rounded-2xl border-white/20 shadow-lg backdrop-blur-md bg-white/70 dark:bg-slate-900/70">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-indigo-600 rounded-lg text-white shadow-lg shadow-indigo-500/30">
                        <Activity size={24} />
                    </div>
                    <span className="text-xl font-bold text-primary-adaptive tracking-tight">Patient Care Network</span>
                </div>
                
                <div className="hidden md:flex gap-8 text-sm font-medium text-muted-adaptive items-center">
                    <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Home</a>
                    <a href="#services" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Services</a>
                    <a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">About Us</a>
                    <a href="#login-section" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Logins</a>
                </div>

                <div className="flex items-center gap-4">
                    {/* Integrated Theme Toggle */}
                    <button 
                        onClick={toggleTheme} 
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition text-muted-adaptive"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <Sun size={20} className="text-yellow-400"/> : <Moon size={20} className="text-indigo-600"/>}
                    </button>

                    <button 
                        onClick={scrollToLogin}
                        className="px-6 py-2 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-500/30 transform hover:-translate-y-0.5"
                    >
                        Login
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 min-h-screen flex items-center">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="px-4 py-2 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-bold mb-6 inline-block border border-indigo-200 dark:border-indigo-500/30">
                            Future of Healthcare
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-primary-adaptive">
                            Advanced <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">Medical Care</span> For Your Family
                        </h1>
                        <p className="text-lg text-muted-adaptive mb-8 leading-relaxed max-w-lg">
                            Experience seamless hospital management with our state-of-the-art digital platform. Book appointments, view records, and connect with specialists instantly.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button onClick={scrollToLogin} className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-1 transition text-lg">
                                Book Appointment
                            </button>
                            <button className="px-8 py-4 glass-card text-primary-adaptive font-bold rounded-xl hover:bg-gray-50/50 dark:hover:bg-white/5 transition text-lg border border-gray-200 dark:border-gray-700">
                                Learn More
                            </button>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative hidden md:block"
                    >
                        <div className="relative z-10 glass-card p-4 rounded-3xl transform rotate-2 hover:rotate-0 transition duration-500 border border-white/20 dark:border-white/10 shadow-2xl">
                           {/* Placeholder for Hero Image - simulating with a gradient div */}
                           <div className="h-[500px] w-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl flex items-center justify-center overflow-hidden relative">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-80 dark:opacity-40 mix-blend-overlay dark:mix-blend-normal"></div>
                                <Activity size={120} className="text-indigo-900/10 dark:text-white/10" />
                           </div>
                           
                           {/* Floating Stats */}
                           <div className="absolute -left-8 top-1/2 glass-card p-4 rounded-xl flex items-center gap-4 animate-bounce hover:pause shadow-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg">
                               <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400"><User size={24}/></div>
                               <div>
                                   <p className="text-xs text-muted-adaptive">Happy Patients</p>
                                   <p className="font-bold text-primary-adaptive">15k+</p>
                               </div>
                           </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Logins Section */}
            <section id="login-section" className="py-20 px-6 relative z-10">
                <div className="max-w-7xl mx-auto text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-adaptive mb-4">Choose Your Portal</h2>
                    <p className="text-muted-adaptive max-w-2xl mx-auto">Secure access for all hospital stakeholders. Select your role to continue.</p>
                </div>

                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { role: 'Patient', icon: <User size={40}/>, desc: 'Book appointments & view history', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', path: '/login', roleKey: 'patient' },
                        { role: 'Doctor', icon: <Stethoscope size={40}/>, desc: 'Manage schedule & patients', color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20', path: '/login', roleKey: 'doctor' },
                        { role: 'Admin', icon: <ShieldCheck size={40}/>, desc: 'System control & reports', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', path: '/login', roleKey: 'admin' }
                    ].map((item, idx) => (
                        <motion.div 
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="glass-card p-8 text-center cursor-pointer hover:border-indigo-500/50 dark:hover:border-indigo-400/50 transition group"
                            onClick={() => navigate(item.path, { state: { role: item.roleKey } })}
                        >
                            <div className={`w-20 h-20 mx-auto rounded-full ${item.bg} flex items-center justify-center mb-6 shadow-inner ${item.color} group-hover:scale-110 transition duration-300`}>
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-primary-adaptive mb-2">{item.role} Login</h3>
                            <p className="text-muted-adaptive mb-6 text-sm">{item.desc}</p>
                            <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm group-hover:underline flex items-center justify-center gap-1">
                                Access Portal <span className="text-lg">&rarr;</span>
                            </span>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Features Services */}
            <section id="services" className="py-20 px-6 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-t border-b border-gray-100 dark:border-white/5">
                 <div className="max-w-7xl mx-auto text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-adaptive mb-4">Our Key Services</h2>
                    <p className="text-muted-adaptive">Comprehensive healthcare solutions powered by technology.</p>
                </div>
                
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {[
                        { 
                            title: 'Cardiology', 
                            icon: <HeartPulse size={32}/>, 
                            color: 'text-red-500',
                            description: 'Our Cardiology department offers comprehensive heart care, including advanced diagnostics, non-invasive treatments, and surgical interventions. We specialize in managing heart diseases, hypertension, and rehabilitation.'
                        },
                        { 
                            title: 'Neurology', 
                            icon: <Brain size={32}/>, 
                            color: 'text-pink-500', 
                            description: 'We provide expert care for disorders of the nervous system. Our specialists treat conditions affecting the brain, spinal cord, and nerves, offering advanced neuroimaging and personalized treatment plans.'
                        },
                        { 
                            title: 'Orthopedics', 
                            icon: <Bone size={32}/>, 
                            color: 'text-yellow-500',
                            description: 'Find relief and mobility with our Orthopedics services. We treat bone, joint, and muscle conditions, offering joint replacements, sports medicine, and trauma care with cutting-edge technology.'
                        },
                        { 
                            title: 'Pharma', 
                            icon: <Pill size={32}/>, 
                            color: 'text-green-500',
                            description: 'Our in-house pharmacy ensures quick access to prescription medications and over-the-counter drugs. Our pharmacists provide medication counseling and health checks for your convenience.'
                        }
                    ].map((s, i) => (
                        <div 
                            key={i} 
                            onClick={() => setSelectedService(s)}
                            className="glass-card p-6 flex flex-col items-center justify-center hover:bg-white dark:hover:bg-white/10 transition transform hover:-translate-y-1 cursor-pointer"
                        >
                            <div className={`${s.color} mb-4 p-3 bg-gray-50 dark:bg-white/5 rounded-full`}>{s.icon}</div>
                            <h4 className="font-bold text-primary-adaptive text-lg">{s.title}</h4>
                            <p className="text-xs text-muted-adaptive mt-2">Click for details</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Service Detail Modal */}
            <AnimatePresence>
                {selectedService && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-lg w-full shadow-2xl overflow-hidden border border-white/20"
                        >
                            <button 
                                onClick={() => setSelectedService(null)}
                                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition text-muted-adaptive"
                            >
                                ✕
                            </button>
                            
                            <div className="flex flex-col items-center text-center">
                                <div className={`${selectedService.color} mb-6 p-4 bg-gray-50 dark:bg-white/5 rounded-full ring-4 ring-white dark:ring-slate-700 shadow-xl`}>
                                    {selectedService.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-primary-adaptive mb-4">{selectedService.title}</h3>
                                <p className="text-muted-adaptive leading-relaxed mb-8">
                                    {selectedService.description}
                                </p>
                                <button 
                                    onClick={() => setSelectedService(null)}
                                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium w-full"
                                >
                                    Close Details
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* About Section */}
            <section id="about" className="py-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                     <div className="glass-card p-2 rounded-2xl rotate-1 hover:rotate-0 transition duration-500">
                        <div className="h-64 md:h-96 bg-gray-200 dark:bg-gray-800 rounded-xl relative overflow-hidden">
                             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-90 dark:opacity-60"></div>
                             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                 <p className="text-white font-medium">Dr. Sarah & Team</p>
                             </div>
                        </div>
                     </div>
                     <div>
                         <span className="text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider text-sm">About Us</span>
                         <h2 className="text-3xl md:text-4xl font-bold text-primary-adaptive mb-6 mt-2">We Are Reimagining Quality Healthcare</h2>
                         <p className="text-muted-adaptive mb-6 leading-relaxed text-lg">
                             By bridging the gap between patients, doctors, and administration, we ensure a seamless flow of information that saves lives and time. 
                         </p>
                         <ul className="space-y-4 mb-8">
                             {['24/7 Emergency Support', 'Qualified Doctors', 'Digital Records'].map((item, i) => (
                                 <li key={i} className="flex items-center gap-3 text-primary-adaptive font-medium">
                                     <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center">✓</div>
                                     {item}
                                 </li>
                             ))}
                         </ul>
                         <button className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline flex items-center gap-2 group">
                             Read Our Story <span className="group-hover:translate-x-1 transition">&rarr;</span>
                         </button>
                     </div>
                </div>
            </section>

             {/* Footer */}
             <footer className="bg-slate-900 text-slate-300 py-16 px-6 mt-12 border-t-4 border-indigo-600">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6 text-white">
                            <div className="p-1 bg-indigo-600 rounded">
                                <Activity size={20}/>
                            </div>
                            <span className="font-bold text-xl tracking-tight">PCN</span>
                        </div>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Advanced Hospital Management System designed for the modern world. Connecting patients with care, instantly.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Icons Placeholder */}
                            {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-800 hover:bg-indigo-600 transition cursor-pointer"></div>)}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6 text-lg">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-indigo-400 transition">Home</a></li>
                            <li><a href="#services" className="hover:text-indigo-400 transition">Services</a></li>
                            <li><a href="#doctors" className="hover:text-indigo-400 transition">Doctors</a></li>
                            <li><a href="#about" className="hover:text-indigo-400 transition">About Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6 text-lg">Legal</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-indigo-400 transition">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition">Cookie Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6 text-lg">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <span className="text-indigo-500">📍</span> 123 Healthcare Ave, Tech City
                            </li>
                            <li className="flex gap-3">
                                <span className="text-indigo-500">📞</span> +1 (555) 123-4567
                            </li>
                            <li className="flex gap-3">
                                <span className="text-indigo-500">✉️</span> support@patientcare.net
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-xs">
                    &copy; 2025 Patient Care Network. All rights reserved.
                </div>
             </footer>
        </div>
    );
};

export default Home;
