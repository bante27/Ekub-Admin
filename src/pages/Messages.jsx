import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Send, Search, ArrowLeft, Loader2, Mail, Trash2 } from 'lucide-react';
import API from '../api/axios'; 
import toast from 'react-hot-toast';

const Messages = () => {
  const { isDarkMode } = useTheme();
  const [activeChatIndex, setActiveChatIndex] = useState(null); // Tracks index in 'chats' array
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState(""); 
  const [sending, setSending] = useState(false); 

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await API.get('/v1/contact');

      if (res.data.success) {
        const formattedData = res.data.data.map((msg, index) => ({
          index, // Reference for local state
          _id: msg._id, // MongoDB ID for API calls
          name: msg.name || "Unknown User",
          email: msg.email,
          subject: msg.subject || "General Inquiry",
          lastMsg: msg.message,
          isRead: msg.isRead,
          time: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          date: new Date(msg.createdAt).toLocaleDateString()
        }));
        setChats(formattedData);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error("Failed to load messages!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (dbId) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      await API.delete(`/v1/contact/${dbId}`);
      toast.success("Message Deleted!");
      setActiveChatIndex(null);
      fetchMessages(); 
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const handleReply = async () => {
    if (!replyText.trim()) return toast.error("Please enter a reply");
    
    setSending(true);
    try {
      const chat = chats[activeChatIndex];
      await API.post('/v1/contact/reply', {
        email: chat.email,
        originalSubject: chat.subject,
        replyText: replyText
      });
      
      toast.success("Reply sent via Email!");
      setReplyText(""); 
    } catch (err) {
      toast.error("Failed to send email. Check your SMTP settings.");
    } finally {
      setSending(false);
    }
  };

  const handleSelectChat = (idx) => {
    setActiveChatIndex(idx);
    setIsChatOpen(true);
  };

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-4">
        <Loader2 className="animate-spin text-yellow-500" size={40} />
        <p className="animate-pulse font-medium">Loading messages...</p>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden transition-colors duration-300">
      
      {/* Sidebar: Chat List */}
      <div className={`w-full lg:w-80 border-r flex flex-col transition-all ${
        isDarkMode ? 'bg-[#141625] border-gray-800' : 'bg-white border-gray-200'
      } ${isChatOpen ? 'hidden lg:flex' : 'flex'}`}>
        
        <div className="p-4 border-b border-gray-800/10">
          <h2 className="text-xl font-bold mb-4">Messages ({chats.length})</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search by name..."
              className={`w-full py-2.5 pl-9 pr-4 rounded-xl text-xs outline-none border ${
                isDarkMode ? 'bg-gray-800/50 border-transparent focus:border-yellow-500' : 'bg-gray-100 border-transparent'
              }`}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.length > 0 ? chats.map((chat) => (
            <div 
              key={chat._id}
              onClick={() => handleSelectChat(chat.index)}
              className={`p-4 cursor-pointer flex items-center gap-3 border-b border-gray-800/5 ${
                activeChatIndex === chat.index 
                ? 'bg-yellow-500/10 border-r-4 border-yellow-500' 
                : 'hover:bg-gray-500/5'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                {chat.name[0].toUpperCase()}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold truncate">{chat.name}</h4>
                  <span className="text-[10px] text-gray-500 shrink-0 ml-2">{chat.time}</span>
                </div>
                <p className="text-xs text-gray-500 truncate mt-0.5">{chat.lastMsg}</p>
              </div>
            </div>
          )) : (
            <div className="p-10 text-center text-gray-400 text-sm italic">No messages found</div>
          )}
        </div>
      </div>

      {/* Main: Chat Window */}
      <div className={`flex-1 flex flex-col relative ${isChatOpen ? 'flex' : 'hidden lg:flex'}`}>
        
        {activeChatIndex !== null ? (
          <>
            <div className={`h-16 border-b flex items-center px-4 lg:px-6 justify-between ${
              isDarkMode ? 'bg-[#1a1c2e]/80 border-gray-800' : 'bg-white border-gray-200'
            }`}>
              <div className="flex items-center gap-3">
                <button onClick={() => setIsChatOpen(false)} className="lg:hidden p-2 text-gray-500">
                  <ArrowLeft size={20} />
                </button>
                <div className="w-9 h-9 rounded-full bg-yellow-500 flex items-center justify-center text-black font-bold">
                  {chats[activeChatIndex].name[0].toUpperCase()}
                </div>
                <div>
                  <h4 className="text-sm font-bold">{chats[activeChatIndex].name}</h4>
                  <p className="text-[10px] text-gray-500">{chats[activeChatIndex].email}</p>
                </div>
              </div>
              <button 
                onClick={() => handleDelete(chats[activeChatIndex]._id)}
                className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
              >
                <Trash2 size={20}/>
              </button>
            </div>

            <div className="flex-1 p-4 lg:p-6 overflow-y-auto space-y-4">
              <div className="flex justify-center text-[10px] text-gray-500">
                Sent on {chats[activeChatIndex].date} at {chats[activeChatIndex].time}
              </div>
              <div className="flex justify-start">
                <div className={`max-w-[85%] p-4 rounded-2xl rounded-tl-none text-sm shadow-sm ${
                  isDarkMode ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 border'
                }`}>
                  <p className="font-bold text-yellow-600 text-[10px] mb-1">
                    SUBJECT: {chats[activeChatIndex].subject}
                  </p>
                  {chats[activeChatIndex].lastMsg}
                </div>
              </div>
            </div>

            <div className={`p-4 border-t ${isDarkMode ? 'bg-[#1a1c2e] border-gray-800' : 'bg-white border-gray-200'}`}>
              <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type an email response..."
                  className={`flex-1 py-3 px-4 rounded-xl text-sm outline-none border ${
                    isDarkMode ? 'bg-[#141625] border-gray-700 focus:border-yellow-500' : 'bg-gray-50 border-gray-200 focus:border-yellow-500'
                  }`}
                  onKeyPress={(e) => e.key === 'Enter' && handleReply()}
                />
                <button 
                  disabled={sending || !replyText.trim()}
                  onClick={handleReply}
                  className="bg-yellow-500 text-black p-3 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                >
                  {sending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
            <Mail size={48} className="mb-4 opacity-10" />
            <p className="font-medium">Select a message to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;