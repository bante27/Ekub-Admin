import React, { useState } from 'react';
import { Users2, Trophy, PlayCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const GroupsAndDraws = () => {
  // Mock data representing different Ekub Groups
  const [groups, setGroups] = useState([
    { id: 'grp_001', name: 'Weekly 5000 Group', members: 20, paid: 18, status: 'Ready' },
    { id: 'grp_002', name: 'Monthly 10000 Group', members: 10, paid: 5, status: 'Waiting' },
  ]);

  const handleManualDraw = (groupId) => {
    const loading = toast.loading("Randomizing members for the draw...");
    
    // Simulating the backend 'generateWinner' logic
    setTimeout(() => {
      toast.dismiss(loading);
      toast.success("Winner Selected: Hanna Belay! 🏆", {
        duration: 5000,
        style: { background: '#1e213a', color: '#facc15', border: '1px solid #facc15' }
      });
    }, 2500);
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-yellow-500">
        <Users2 /> Groups & Draw Management
      </h2>

      <div className="grid grid-cols-1 gap-6">
        {groups.map((group) => (
          <div key={group.id} className="bg-[#1e213a] p-6 rounded-2xl border border-gray-800 shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white">{group.name}</h3>
              <div className="flex gap-6 mt-2 text-sm">
                <span className="text-gray-400">Members: <b className="text-white">{group.members}</b></span>
                <span className="text-gray-400">Payments: <b className="text-green-400">{group.paid}/{group.members}</b></span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-gray-800 p-3 rounded-lg border border-gray-700 text-center min-w-[120px]">
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Status</p>
                <p className={`text-xs font-bold ${group.status === 'Ready' ? 'text-green-400' : 'text-yellow-500'}`}>
                  {group.status.toUpperCase()}
                </p>
              </div>

              <button 
                onClick={() => handleManualDraw(group.id)}
                disabled={group.status !== 'Ready'}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black transition-all shadow-lg
                  ${group.status === 'Ready' 
                    ? 'bg-yellow-500 text-black hover:scale-105 active:scale-95' 
                    : 'bg-gray-700 text-gray-500 cursor-not-allowed'}
                `}
              >
                <Trophy size={18} /> GENERATE WINNER
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-6 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl">
        <h4 className="font-bold text-yellow-500 flex items-center gap-2 mb-2">
           <Clock size={16}/> Admin Note
        </h4>
        <p className="text-gray-400 text-sm">
          A group is marked as "READY" only when all members have approved receipts in the **Payment Requests** section.
        </p>
      </div>
    </div>
  );
};

export default GroupsAndDraws;