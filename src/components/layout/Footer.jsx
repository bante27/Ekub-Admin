import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, MessageSquare, ShieldCheck } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const Footer = () => {
  const { isDarkMode } = useTheme();

  return (
    <>
      {/* Desktop Footer */}
      <footer className={`hidden lg:flex justify-between items-center p-6 border-t mt-auto ${
        isDarkMode ? 'bg-[#1a1c2e] border-gray-800 text-gray-500' : 'bg-white border-gray-200 text-gray-400'
      }`}>
        <p className="text-[10px] lg:text-xs">© 2026 EKUB Admin Portal.</p>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className={`lg:hidden fixed bottom-0 left-0 right-0 h-16 border-t z-50 flex items-center justify-around shadow-lg transition-colors ${
        isDarkMode ? 'bg-[#141625] border-gray-800' : 'bg-white border-gray-200'
      }`}>
        {[
          { icon: LayoutDashboard, label: 'Home', path: '/' },
          { icon: ShieldCheck, label: 'KYC', path: '/kyc' },
          { icon: Users, label: 'Users', path: '/users' },
          { icon: MessageSquare, label: 'Chat', path: '/messages' },
        ].map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            // ✅ እዚህ ጋር ነው ስህተቱ የነበረው: { isActive } መጨመር አለበት
            className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${
              isActive ? 'text-yellow-500 scale-105 font-bold' : 'text-gray-500 opacity-70'
            }`}
          >
            <item.icon size={18} />
            <span className="text-[9px] uppercase tracking-tighter">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Footer;