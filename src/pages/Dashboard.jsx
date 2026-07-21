import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Trophy, Settings as SettingsIcon, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';

const Dashboard = () => {
  const { isDarkMode } = useTheme();

  const [pendingPayments] = useState([
    { id: 1, name: 'John Doe', amount: '2000', status: '2000' },
    { id: 2, name: 'Ekub A', amount: '2000', status: 'Reviewed' },
    { id: 3, name: 'Abebe B.', amount: '2000', status: 'Pending' }
  ]);

  const cardBg = isDarkMode ? 'bg-[#1e213a] border-gray-800' : 'bg-white border-gray-200 shadow-md';
  const textColor = isDarkMode ? 'text-white' : 'text-gray-800';
  const subTextColor = isDarkMode ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className="p-4 lg:p-8 min-h-screen transition-colors duration-300">
      
      {/* Header - Responsive padding */}
      <header className="flex justify-between items-center mb-6 lg:mb-8">
        <h1 className={`text-xl lg:text-2xl font-bold ${textColor}`}>Admin Dashboard</h1>
        <div className="flex items-center gap-3">
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'} p-2 rounded-full cursor-pointer`}>
            <SettingsIcon size={18} className={isDarkMode ? 'text-white' : 'text-gray-700'} />
          </div>
          <div className="w-8 h-8 lg:w-10 lg:h-10 bg-yellow-500 rounded-full border-2 border-gray-700 shadow-lg"></div>
        </div>
      </header>

      {/* 1. Summary Cards - Smart Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
        {[
          { label: 'Total Users', value: '150', color: isDarkMode ? 'bg-white' : 'bg-white' },
          { label: 'Pending Payments', value: '3', color: 'bg-yellow-500' },
          { label: 'Total Collected', value: '50,000 ETB', color: isDarkMode ? 'bg-white' : 'bg-white' }
        ].map((stat, i) => (
          <div key={i} className={`${stat.color} p-5 lg:p-6 rounded-2xl text-center shadow-lg transition-transform hover:scale-[1.02]`}>
            <p className={`text-[10px] lg:text-xs font-bold uppercase ${stat.color === 'bg-yellow-500' ? 'text-black/60' : 'text-gray-500'}`}>
              {stat.label}
            </p>
            <h2 className={`text-2xl lg:text-4xl font-black mt-1 ${stat.color === 'bg-yellow-500' ? 'text-black' : 'text-gray-900'}`}>
              {stat.value}
            </h2>
          </div>
        ))}
      </div>

      <div className="space-y-6 lg:space-y-8">
        {/* 2. Pending Payments Section */}
        <section className={`${cardBg} rounded-2xl p-4 lg:p-6 border`}>
          <h3 className={`text-lg lg:text-xl font-bold mb-4 lg:mb-6 flex items-center gap-2 ${textColor}`}>
            <CreditCard className="text-yellow-500" size={20} /> Pending Payments
          </h3>

          {/* Desktop Table (Visible on lg and up) */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left">
              <thead className={`${subTextColor} text-xs uppercase border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <tr>
                  <th className="pb-4 px-2">#</th>
                  <th className="pb-4">User Name</th>
                  <th className="pb-4">Amount</th>
                  <th className="pb-4">Status</th>
                  <th className="pb-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {pendingPayments.map((p) => (
                  <tr key={p.id} className="border-b border-gray-800/10 hover:bg-yellow-500/5 transition-colors">
                    <td className="py-4 px-2">{p.id}</td>
                    <td className="py-4 font-bold">{p.name}</td>
                    <td className="py-4">{p.amount} ETB</td>
                    <td className="py-4 italic">{p.status}</td>
                    <td className="py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold">Approve</button>
                        <button className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold">Reject</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ✅ Smart Mobile View (Visible only on small screens) */}
          <div className="lg:hidden space-y-4">
            {pendingPayments.map((p) => (
              <div key={p.id} className={`p-4 rounded-xl border ${isDarkMode ? 'bg-gray-800/40 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">User</p>
                    <h4 className="font-bold">{p.name}</h4>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 font-bold uppercase">Amount</p>
                    <h4 className="font-bold text-yellow-500">{p.amount} ETB</h4>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-green-600 text-white py-2 rounded-lg text-xs font-bold">Approve</button>
                  <button className="flex-1 bg-red-500 text-white py-2 rounded-lg text-xs font-bold">Reject</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Draw Control Section - Responsive Layout */}
        <section className={`${cardBg} rounded-2xl p-6 lg:p-8 border`}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left space-y-1">
              <h3 className="text-lg lg:text-xl font-bold text-yellow-500 flex items-center justify-center lg:justify-start gap-2">
                <Trophy size={20}/> Draw Control
              </h3>
              <p className={`${subTextColor} text-xs italic`}>Status: <span className="text-green-500 font-bold">READY FOR DRAW</span></p>
            </div>
            
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => toast.success("Winner Selection Started!")}
              className="w-full lg:w-auto bg-yellow-500 text-black px-10 py-4 rounded-xl font-black text-md lg:text-lg shadow-lg"
            >
              Generate Winner
            </motion.button>
            
            <div className={`w-full lg:w-auto ${isDarkMode ? 'bg-gray-800/50' : 'bg-gray-100'} p-4 rounded-xl border border-gray-700 text-center`}>
              <p className={`text-[10px] uppercase font-bold ${subTextColor}`}>Time to Next Draw</p>
              <p className="text-yellow-500 font-mono font-bold text-lg lg:text-xl">02d : 05h : 30m</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;