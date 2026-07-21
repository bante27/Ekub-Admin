import React, { useState } from 'react';
import { CreditCard, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const PaymentRequests = () => {
  // Mock data representing 'getPendingPayments'
  const [payments, setPayments] = useState([
    { id: 'p1', user: 'Dawit Isaac', amount: '3,000 ETB', method: 'CBE', time: '10 mins ago' },
    { id: 'p2', user: 'Hanna Belay', amount: '3,000 ETB', method: 'Telebirr', time: '2 hours ago' },
  ]);

  const approve = (id) => {
    // Simulates 'approvePayment'
    setPayments(prev => prev.filter(p => p.id !== id));
    toast.success("Payment Confirmed and Added to Group Balance!");
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-yellow-500">
        <CreditCard /> Pending Payment Confirmations
      </h2>
      <div className="space-y-4">
        {payments.map(p => (
          <div key={p.id} className="bg-[#1e213a] p-5 rounded-xl border-l-4 border-yellow-500 flex justify-between items-center shadow-md">
            <div>
              <p className="font-bold text-lg">{p.user}</p>
              <div className="flex gap-4 text-sm text-gray-400 mt-1">
                <span>Amount: <b className="text-white">{p.amount}</b></span>
                <span>Bank: <b className="text-white">{p.method}</b></span>
                <span className="flex items-center gap-1"><Clock size={14}/> {p.time}</span>
              </div>
            </div>
            <button 
              onClick={() => approve(p.id)}
              className="bg-yellow-500 text-black px-6 py-2 rounded-lg font-bold hover:bg-yellow-400 transition-all"
            >
              Verify Receipt
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentRequests;