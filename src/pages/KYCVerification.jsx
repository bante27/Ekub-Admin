import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { CheckCircle, XCircle, Eye } from 'lucide-react';

const KYCVerification = () => {
  const { isDarkMode } = useTheme();
  const cardBg = isDarkMode ? 'bg-[#1e213a] border-gray-800' : 'bg-white border-gray-200 shadow-md';

  const kycData = [
    { id: 1, name: 'Marta Tesfaye', type: 'National ID', status: 'Pending', date: 'Mar 2, 2026' },
    { id: 2, name: 'Dawit Isaac', type: 'Passport', status: 'Pending', date: 'Mar 1, 2026' },
  ];

  return (
    <div className="p-4 lg:p-8">
      <h2 className="text-xl font-bold mb-6">KYC Verification</h2>
      
      {/* Mobile Card View - ስማርት መንገድ */}
      <div className="grid grid-cols-1 gap-4 lg:hidden">
        {kycData.map((user) => (
          <div key={user.id} className={`${cardBg} p-5 rounded-2xl border`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold">{user.name}</h4>
                <p className="text-xs text-gray-500">{user.type} • {user.date}</p>
              </div>
              <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 text-[10px] font-bold rounded-full uppercase">
                {user.status}
              </span>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 py-2.5 rounded-xl text-xs font-bold">
                <Eye size={14} /> View ID
              </button>
              <button className="flex-1 bg-green-600 text-white py-2.5 rounded-xl text-xs font-bold">Approve</button>
              <button className="p-2.5 bg-red-500/10 text-red-500 rounded-xl"><XCircle size={18}/></button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View - ለትልቅ ስክሪን */}
      <div className="hidden lg:block overflow-hidden rounded-2xl border border-gray-800/10">
        <table className={`w-full text-left ${isDarkMode ? 'bg-[#1e213a]' : 'bg-white'}`}>
          <thead className="bg-gray-500/5 text-xs uppercase font-bold">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">ID Type</th>
              <th className="p-4">Date Submitted</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/10">
            {kycData.map((user) => (
              <tr key={user.id} className="hover:bg-yellow-500/5 transition-colors">
                <td className="p-4 font-medium">{user.name}</td>
                <td className="p-4 text-sm">{user.type}</td>
                <td className="p-4 text-sm text-gray-500">{user.date}</td>
                <td className="p-4 text-right flex justify-end gap-3">
                  <button className="text-blue-500 hover:underline text-sm font-bold">Review</button>
                  <button className="text-green-500 font-bold text-sm">Approve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KYCVerification;