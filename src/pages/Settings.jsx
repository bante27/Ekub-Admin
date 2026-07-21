import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  User, Lock, Bell, Shield, 
  Globe, CreditCard, Save, RefreshCcw, Settings as SettingsIcon 
} from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const { isDarkMode } = useTheme();
  
  // የ Theme ሁኔታን መሰረት ያደረጉ ስታይሎች
  const cardStyle = isDarkMode ? 'bg-[#1e213a] border-gray-800' : 'bg-white border-gray-200 shadow-md';
  const inputStyle = `w-full p-2.5 rounded-lg border transition-all outline-none ${
    isDarkMode 
    ? 'bg-[#141625] border-gray-700 focus:border-yellow-500 text-white' 
    : 'bg-gray-50 border-gray-300 focus:border-yellow-500 text-gray-900'
  }`;

  const handleSave = () => {
    toast.success("Settings updated successfully! ማስተካከያው ተቀምጧል!");
  };

  return (
    <div className="p-8 max-w-5xl mx-auto transition-colors duration-300">
      <h2 className={`text-2xl font-bold mb-8 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
        <SettingsIcon size={28} className="text-yellow-500" /> System Settings (ማስተካከያ)
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Navigation - ለ Settings ምርጫዎች */}
        <div className="md:col-span-1 space-y-2">
          {[
            { name: 'General', icon: Globe },
            { name: 'Admin Profile', icon: User },
            { name: 'Bank Details', icon: CreditCard },
            { name: 'Security', icon: Shield },
            { name: 'Notifications', icon: Bell },
          ].map((item, index) => (
            <button key={index} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
              index === 0 
              ? 'bg-yellow-500 text-black' 
              : isDarkMode ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-200'
            }`}>
              <item.icon size={18} /> {item.name}
            </button>
          ))}
        </div>

        {/* ዋናው የ Settings ይዘት */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Ekub Config Section */}
          <section className={`p-6 rounded-2xl border ${cardStyle}`}>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Globe size={18} className="text-yellow-500" /> Ekub Configuration
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Service Fee (ETB)</label>
                <input type="number" defaultValue="50" className={inputStyle} />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Penalty Rate (%)</label>
                <input type="number" defaultValue="2" className={inputStyle} />
              </div>
            </div>
          </section>

          {/* Admin Account Section */}
          <section className={`p-6 rounded-2xl border ${cardStyle}`}>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <User size={18} className="text-yellow-500" /> Admin Profile
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-2xl font-black text-black">A</div>
                <button className="text-xs font-bold text-yellow-500 border border-yellow-500/30 px-3 py-1 rounded-lg hover:bg-yellow-500 hover:text-black transition-all">
                  Change Photo
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Admin Name</label>
                  <input type="text" defaultValue="Super Admin" className={inputStyle} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                  <input type="email" defaultValue="admin@ekub.com" className={inputStyle} />
                </div>
              </div>
            </div>
          </section>

          {/* Payment Details Section */}
          <section className={`p-6 rounded-2xl border ${cardStyle}`}>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <CreditCard size={18} className="text-yellow-500" /> Payment & Bank Account
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Primary Bank</label>
                <select className={inputStyle}>
                  <option>Commercial Bank of Ethiopia (CBE)</option>
                  <option>Awash Bank</option>
                  <option>Telebirr</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Account Number</label>
                <input type="text" defaultValue="100023456789" className={inputStyle} />
              </div>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-8">
            <button className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
              isDarkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}>
              <RefreshCcw size={18} /> Reset
            </button>
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 bg-yellow-500 text-black px-8 py-2.5 rounded-xl font-bold shadow-lg shadow-yellow-500/20 hover:scale-105 transition-all"
            >
              <Save size={18} /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;