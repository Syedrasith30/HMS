import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, User, Loader, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { register, user } = useAuth();

    // Redirect if already logged in
    useEffect(() => {
        if (user) {
            if (user.role === 'admin') navigate('/admin-dashboard');
            else if (user.role === 'doctor') navigate('/doctor-dashboard');
            else navigate('/patient-dashboard');
        }
    }, [user, navigate]);

    // Determine role from navigation state, default to 'patient' if accessed directly
    const forcedRole = location.state?.role || 'patient';

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // Role is now fixed based on context
    const [role] = useState(forcedRole); 
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Helper to get display title
    const getTitle = () => {
      switch(role) {
          case 'admin': return 'Register as Admin';
          case 'doctor': return 'Register as Doctor';
          default: return 'Register as Patient';
      }
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            await register(name, email, password, role);
            if (role === 'admin') navigate('/admin-dashboard');
            else if (role === 'doctor') navigate('/doctor-dashboard');
            else navigate('/patient-dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="page-container flex items-center justify-center">
             {/* Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-blob"></div>
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
            </div>

            <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="glass-card p-8 w-full max-w-md relative z-10 mx-4"
            >
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-extrabold text-primary-adaptive">{getTitle()}</h2>
                    <p className="text-muted-adaptive mt-2 font-medium">Join Patient Care Network</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-600 dark:text-red-400 p-3 rounded-lg mb-4 flex items-center gap-2 text-sm">
                        <AlertCircle size={16} />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={submitHandler} className="space-y-4">
                     <div className="space-y-1">
                        <label className="text-sm font-medium text-primary-adaptive ml-1">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-muted-adaptive" />
                            </div>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="input-adaptive"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-primary-adaptive ml-1">Email</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-muted-adaptive" />
                            </div>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="input-adaptive"
                                placeholder="your@email.com"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-primary-adaptive ml-1">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-muted-adaptive" />
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="input-adaptive"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                    
                    {/* Role is implicitly handled, no dropdown shown */}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="btn-primary mt-4"
                    >
                         {isLoading ? <Loader className="animate-spin h-5 w-5" /> : 'Register'}
                    </button>
                </form>
                <p className="mt-6 text-center text-muted-adaptive">
                    Already have an account? <Link to="/login" state={{ role: forcedRole }} className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Sign In</Link>
                </p>
            </motion.div>
        </div>
    );
}
export default Register;
