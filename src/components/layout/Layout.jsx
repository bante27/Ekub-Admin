import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, ShieldCheck, FileText, 
  Users2, Settings, Sun, Moon, Users, Bell, Search, X, Menu
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import Footer from './Footer'; // ✅ ያመጣኸው Footer

const Layout = ({ children }) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'KYC Verification', path: '/kyc', icon: ShieldCheck },
    { name: 'Payment Requests', path: '/payments', icon: FileText },
    { name: 'Groups & Draws', path: '/groups', icon: Users2 },
    { name: 'User Management', path: '/users', icon: Users },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Messages', path: '/messages', icon: Bell },
  ];

  const notifications = [
    { id: 1, title: "New Payment", desc: "Abebe sent 2000 ETB", time: "2m ago" },
    { id: 2, title: "KYC Uploaded", desc: "Marta updated ID", time: "1h ago" },
  ];

  return (
    <div className={`flex min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-[#1a1c2e] text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      
      {/* 1. Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* 2. Sidebar - Desktop fixed, Mobile drawer */}
      <aside className={`w-64 fixed h-full p-6 border-r transition-all duration-300 z-[70] ${
        isDarkMode ? 'bg-[#141625] border-gray-800' : 'bg-white border-gray-200 shadow-xl'
      } ${isSidebarOpen ? 'left-0' : '-left-64 lg:left-0'}`}>
        
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-500 p-1 rounded text-black font-extrabold text-xl shadow-lg">1E</div>
            <span className={`font-black text-lg tracking-wider ${!isDarkMode && 'text-gray-800'}`}>EKUB</span>
          </div>
          <button className="lg:hidden p-1 text-gray-500" onClick={() => setIsSidebarOpen(false)}><X size={24}/></button>
        </div>
        
        <nav className="space-y-1.5">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 p-3 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'bg-yellow-500 text-black font-bold shadow-lg' 
                  : isDarkMode 
                    ? 'text-gray-400 hover:text-white hover:bg-gray-800/50' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'}
              `}
            >
              <item.icon size={18} />
              <span className="text-sm font-semibold">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className={`absolute bottom-6 left-6 right-6 p-4 rounded-2xl border ${
          isDarkMode ? 'bg-gray-800/20 border-gray-700' : 'bg-gray-50 border-gray-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-yellow-500 border border-black/10 shadow-sm"></div>
            <div className="overflow-hidden">
              <p className="text-[11px] font-bold truncate">Admin User</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-tighter">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 3. Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 lg:ml-64`}>
        
        <header className={`h-16 border-b flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40 transition-colors duration-300 ${
          isDarkMode ? 'bg-[#1a1c2e]/80 border-gray-800' : 'bg-white/80 border-gray-200 shadow-sm'
        } backdrop-blur-md`}>
          
          <div className="flex items-center gap-3">
            <button 
              className="lg:hidden p-2 rounded-xl bg-gray-500/10 text-gray-500"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>

            <div className="relative hidden md:block w-64 lg:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="text" 
                placeholder="Search anything..."
                className={`w-full py-2 pl-10 pr-4 rounded-xl text-xs transition-all outline-none border ${
                  isDarkMode ? 'bg-[#141625] border-gray-800 focus:border-yellow-500' : 'bg-gray-100 border-transparent focus:bg-white focus:border-yellow-500'
                }`}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-3">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2.5 rounded-xl transition-all relative ${isDarkMode ? 'bg-gray-800/50 text-gray-400' : 'bg-gray-100 text-gray-600'}`}
              >
                <Bell size={18} />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#1a1c2e]"></span>
              </button>

              {showNotifications && (
                <div className={`absolute right-0 mt-3 w-72 rounded-2xl shadow-2xl border z-50 overflow-hidden ${isDarkMode ? 'bg-[#1e213a] border-gray-700' : 'bg-white border-gray-200'}`}>
                  <div className="p-4 border-b border-gray-700/50 flex justify-between items-center bg-gray-500/5">
                    <span className="font-bold text-xs uppercase tracking-widest">Notifications</span>
                    <button onClick={() => setShowNotifications(false)}><X size={14}/></button>
                  </div>
                  <div className="max-h-60 overflow-y-auto">
                    {notifications.map(n => (
                      <div key={n.id} className="p-4 hover:bg-yellow-500/5 border-b border-gray-500/5 cursor-pointer transition-colors">
                        <p className="font-bold text-xs">{n.title}</p>
                        <p className="text-[10px] text-gray-500 mt-1">{n.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button onClick={toggleTheme} className={`p-2.5 rounded-xl transition-all ${isDarkMode ? 'bg-gray-800/50 text-yellow-400' : 'bg-gray-100 text-gray-600'}`}>
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 p-4 lg:p-8 pb-20 lg:pb-8"> {/* Added bottom padding for mobile nav */}
          {children}
        </main>

        {/* ✅ Smart Footer: Desktop & Mobile ቻናል ይለያያል */}
        <Footer />
      </div>
    </div>
  );
};

export default Layout;