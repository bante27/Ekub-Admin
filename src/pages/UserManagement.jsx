import React, { useState } from 'react';
import { Users, Trash2, Search, Mail, ShieldCheck, ShieldAlert, MoreVertical } from 'lucide-react';
import toast from 'react-hot-toast';

const UserManagement = () => {
  const [users, setUsers] = useState([
    { id: '1', name: 'Abebe Kebede', email: 'abebe@mail.com', role: 'Member', status: 'Verified' },
    { id: '2', name: 'Marta Tesfaye', email: 'marta@mail.com', role: 'Member', status: 'Pending' },
    { id: '3', name: 'John Doe', email: 'john@mail.com', role: 'Admin', status: 'Verified' },
    { id: '4', name: 'Sara Belay', email: 'sara@mail.com', role: 'Member', status: 'Verified' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const handleDeleteUser = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      setUsers(prev => prev.filter(user => user.id !== id));
      toast.success(`${name} has been removed from Ekub.`);
    }
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 lg:p-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 lg:mb-8 gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold flex items-center gap-2 text-yellow-500">
            <Users size={22} /> User Management
          </h2>
          <p className="text-gray-400 text-xs lg:text-sm">Review, verify, or remove members</p>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input 
            type="text" 
            placeholder="Search users..."
            className="w-full bg-[#141625] border border-gray-800 rounded-xl py-2.5 pl-10 pr-4 text-xs lg:text-sm focus:outline-none focus:border-yellow-500 transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* --- Desktop View: Table (Visible on large screens) --- */}
      <div className="hidden lg:block bg-[#1e213a] rounded-2xl overflow-hidden border border-gray-800 shadow-xl">
        <table className="w-full text-left">
          <thead className="bg-[#141625] text-gray-400 text-xs uppercase font-bold">
            <tr>
              <th className="px-6 py-4">Full Name</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-white/5 transition-colors text-sm">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-white">{user.name}</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Mail size={12} /> {user.email}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-300">{user.role}</td>
                <td className="px-6 py-4">
                  {user.status === 'Verified' ? (
                    <span className="flex items-center gap-1 text-[10px] text-green-400 font-bold border border-green-400/20 bg-green-400/5 px-2 py-0.5 rounded-full w-fit">
                      <ShieldCheck size={12} /> VERIFIED
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] text-yellow-500 font-bold border border-yellow-500/20 bg-yellow-500/5 px-2 py-0.5 rounded-full w-fit">
                      <ShieldAlert size={12} /> PENDING
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => handleDeleteUser(user.id, user.name)} className="text-gray-500 hover:text-red-500 p-2">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- ✅ Smart Mobile View: Compact Cards (Visible only on mobile/tablet) --- */}
      <div className="lg:hidden space-y-3">
        {filteredUsers.map((user) => (
          <div key={user.id} className="bg-[#1e213a] p-4 rounded-xl border border-gray-800 shadow-md">
            <div className="flex justify-between items-start">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500 font-bold">
                  {user.name[0]}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{user.name}</h4>
                  <p className="text-[10px] text-gray-500 flex items-center gap-1 mt-0.5">
                    <Mail size={10} /> {user.email}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => handleDeleteUser(user.id, user.name)}
                className="text-gray-500 p-1 hover:text-red-500"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-800">
              <span className="text-[10px] text-gray-400 bg-gray-800 px-2 py-1 rounded">
                {user.role}
              </span>
              <div>
                {user.status === 'Verified' ? (
                  <span className="flex items-center gap-1 text-[10px] text-green-400 font-bold">
                    <ShieldCheck size={12} /> VERIFIED
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px] text-yellow-500 font-bold">
                    <ShieldAlert size={12} /> PENDING
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="p-10 text-center text-gray-500 text-xs italic">No users found.</div>
      )}
    </div>
  );
};

export default UserManagement;