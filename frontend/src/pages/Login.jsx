import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, Loader, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { user } = useAuth(); // Get user from context
  const { login, logout } = useAuth(); 
  const navigate = useNavigate();
  const location = useLocation();

  const expectedRole = location.state?.role; 

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
        if (user.role === 'admin') navigate('/admin-dashboard');
        else if (user.role === 'doctor') navigate('/doctor-dashboard');
        else navigate('/patient-dashboard');
    }
  }, [user, navigate]);

  // Helper to get display title
  const getTitle = () => {
      switch(expectedRole) {
          case 'admin': return 'Admin Login';
          case 'doctor': return 'Doctor Login';
          case 'patient': return 'Patient Login';
          default: return 'Welcome Back';
      }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const data = await login(email, password);
      
      // Strict Role Validation
      if (expectedRole && data.role !== expectedRole) {
          // If the logged-in user's role doesn't match the portal they tried to access
          logout(); // Force logout
          setError(`Access Denied. This portal is for ${expectedRole}s only.`);
          return; // Stop execution
      }

      // Redirect based on role
      if (data.role === 'admin') navigate('/admin-dashboard');
      else if (data.role === 'doctor') navigate('/doctor-dashboard');
      else navigate('/patient-dashboard');

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-container flex items-center justify-center">
       {/* Background Elements */}
       <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
       </div>

       <motion.div 
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ duration: 0.5 }}
         className="glass-card p-8 w-full max-w-md relative z-10 mx-4"
       >
         <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-primary-adaptive capitalize">{getTitle()}</h2>
            <p className="text-muted-adaptive mt-2 font-medium">Sign in to continue</p>
         </div>
         
         {error && (
            <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-500/10 border border-red-500/50 text-red-600 dark:text-red-400 p-3 rounded-lg mb-6 flex items-center gap-2 text-sm"
            >
                <AlertCircle size={16} />
                <span>{error}</span>
            </motion.div>
         )}

         <form onSubmit={submitHandler} className="space-y-6">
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
            
            <button 
                type="submit" 
                disabled={isLoading}
                className="btn-primary mt-4"
            >
                {isLoading ? <Loader className="animate-spin h-5 w-5" /> : 'Sign In'}
            </button>
         </form>

         <div className="mt-8 text-center space-y-4">
             <p className="text-muted-adaptive">
               Don't have an account? <Link to="/register" state={{ role: expectedRole }} className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Register now</Link>
             </p>
         </div>
       </motion.div>
    </div>
  );
}
export default Login;
