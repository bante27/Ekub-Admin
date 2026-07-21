import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Phone, ArrowRight, Lock, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import toast from 'react-hot-toast';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // ✅ Matches Backend req.body: { phoneNumber, password }
  const [formData, setFormData] = useState({ phoneNumber: '', password: '' });

  const { login, user, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && isAuthenticated && user) {
      navigate('/', { replace: true });
    }
  }, [user, isAuthenticated, loading, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation
    if (!formData.phoneNumber || !formData.password) {
      toast.error('Please enter phone number and password.');
      setIsLoading(false);
      return;
    }

    try {
      const result = await login(formData); 
      
      if (result.success) {
        toast.success('Access Granted! Welcome back.');
        navigate('/', { replace: true });
      } else {
        // ✅ Backend sends error in 'msg' field
        toast.error(result.msg || 'Invalid Credentials');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.msg || 'Connection error. Check backend.';
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 font-sans">
      {/* Left Design Section */}
      <div className="hidden md:flex md:w-1/2 bg-[#1a1c2e] justify-center items-center p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-500 via-transparent to-transparent"></div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-white text-center z-10"
        >
          <div className="bg-yellow-500 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl rotate-3">
             <Shield size={48} className="text-[#1a1c2e]" />
          </div>
          <h1 className="text-5xl font-black mb-4 tracking-tighter italic">EKUB<span className="text-yellow-500">ADMIN</span></h1>
          <p className="text-slate-400 text-lg max-w-xs mx-auto">Centralized management portal for your digital community savings.</p>
        </motion.div>
      </div>

      {/* Right Form Section */}
      <div className="flex flex-1 justify-center items-center p-6 bg-white">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-left">
            <h2 className="text-3xl font-bold text-slate-900">Sign In</h2>
            <p className="text-slate-500 mt-2">Enter your admin credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Phone Number</label>
              <div className="relative group">
                <Input
                  name="phoneNumber"
                  type="text"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="09..."
                  className="pl-12 py-4 w-full bg-slate-50 border-slate-200 rounded-2xl focus:ring-2 focus:ring-yellow-500 transition-all outline-none text-slate-900"
                />
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-yellow-500 transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Password</label>
              <div className="relative group">
                <Input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="pl-12 pr-12 py-4 w-full bg-slate-50 border-slate-200 rounded-2xl focus:ring-2 focus:ring-yellow-500 transition-all outline-none text-slate-900"
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-yellow-500 transition-colors" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 rounded-2xl bg-[#1a1c2e] text-white font-bold hover:bg-slate-800 shadow-xl transition-all flex items-center justify-center gap-3 ${
                isLoading ? 'opacity-80 cursor-not-allowed' : ''
              }`}
            >
              {isLoading ? (
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>Authorize Login <ArrowRight size={20} /></>
              )}
            </Button>
          </form>

          <p className="mt-12 text-center text-slate-400 text-xs font-medium">
            EKUB ETHIOPIA &copy; {new Date().getFullYear()} — Secure Admin Access
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;