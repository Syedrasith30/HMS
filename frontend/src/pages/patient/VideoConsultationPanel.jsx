import React, { useState, useEffect, useRef } from 'react';
import { Video, Mic, MicOff, VideoOff, PhoneOff, MessageSquare, User, Send, X } from 'lucide-react';
import { motion } from 'framer-motion';

const VideoConsultationPanel = ({ user }) => {
    const [isInCall, setIsInCall] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [showChat, setShowChat] = useState(false);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [duration, setDuration] = useState(0);
    const timerRef = useRef(null);
    const chatEndRef = useRef(null);

    useEffect(() => {
        if (isInCall) {
            timerRef.current = setInterval(() => {
                setDuration(prev => prev + 1);
            }, 1000);
        } else {
            clearInterval(timerRef.current);
            setDuration(0);
        }
        return () => clearInterval(timerRef.current);
    }, [isInCall]);

    useEffect(() => {
        if (showChat) {
            chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, showChat]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        setMessages([...messages, { type: 'sent', text: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        setNewMessage('');
        
        // Simulate reply
        setTimeout(() => {
             setMessages(prev => [...prev, { type: 'received', text: "I can hear you clearly. Let's proceed.", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        }, 2000);
    };

    const endCall = () => {
        setIsInCall(false);
        setMessages([]);
    };

    if (!isInCall) {
        return (
            <div className="space-y-6">
                <div className="glass-card p-8 text-center bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
                    <div className="w-20 h-20 mx-auto bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 shadow-lg">
                        <Video size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-primary-adaptive mb-2">Online Video Consultation</h3>
                    <p className="text-muted-adaptive max-w-lg mx-auto mb-8">
                        Connect with top specialists from the comfort of your home. Secure, private, and HD quality video consultations.
                    </p>
                    <button 
                        onClick={() => setIsInCall(true)}
                        className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-1 transition text-lg flex items-center gap-3 mx-auto"
                    >
                        <Video size={24} /> Start Instant Consultation
                    </button>
                    <p className="text-xs text-muted-adaptive mt-4">Average wait time: &lt; 2 minutes</p>
                </div>

                <h4 className="font-bold text-primary-adaptive text-lg px-2">Upcoming Virtual Appointments</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {[1].map((_, i) => (
                         <div key={i} className="glass-card p-4 flex items-center gap-4 border border-indigo-100 dark:border-indigo-500/20">
                             <div className="w-16 h-16 rounded-xl bg-gray-200 dark:bg-gray-700 overflow-hidden relative">
                                  <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200" alt="Doctor" className="w-full h-full object-cover" />
                             </div>
                             <div className="flex-1">
                                 <h5 className="font-bold text-primary-adaptive">Dr. Emily Chen</h5>
                                 <p className="text-xs text-muted-adaptive">Cardiologist • Today, 4:00 PM</p>
                                 <div className="flex gap-2 mt-2">
                                     <button className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs rounded-lg font-semibold hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition">
                                         Join Waiting Room
                                     </button>
                                 </div>
                             </div>
                         </div>
                     ))}
                </div>
            </div>
        );
    }

    return (
        <div className="relative h-[calc(100vh-200px)] bg-black/90 rounded-2xl overflow-hidden shadow-2xl border border-gray-800 flex flex-col md:flex-row">
            {/* Main Video Area */}
            <div className={`relative flex-1 bg-slate-900 flex items-center justify-center ${showChat ? 'hidden md:flex' : 'flex'}`}>
                {/* Simulated Remote Video Stream */}
                <div className="absolute inset-0">
                    <img 
                        src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=1000" 
                        alt="Doctor Video" 
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>

                {/* Status Overlay */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-white text-xs border border-white/10">
                     <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                     {formatTime(duration)}
                </div>

                <div className="absolute top-4 right-4 text-white text-sm font-medium drop-shadow-md">
                    Dr. Sarah Wilson
                </div>

                {/* Self View (PIP) */}
                <div className="absolute bottom-24 right-4 w-32 h-48 md:w-48 md:h-36 bg-gray-800 rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl drag-cursor">
                    {isVideoOff ? (
                         <div className="w-full h-full flex items-center justify-center bg-slate-800 text-white">
                             <User size={32} />
                         </div>
                    ) : (
                         <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300" alt="My Video" className="w-full h-full object-cover transform scale-x-[-1]" />
                    )}
                    <div className="absolute bottom-2 left-2 text-xs text-white bg-black/50 px-2 rounded">You</div>
                </div>

                {/* Controls Bar */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-gray-900/80 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 shadow-2xl z-20">
                    <button 
                        onClick={() => setIsMuted(!isMuted)}
                        className={`p-3 rounded-full transition ${isMuted ? 'bg-red-500 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
                    >
                        {isMuted ? <MicOff size={20}/> : <Mic size={20}/>}
                    </button>
                    <button 
                        onClick={() => setIsVideoOff(!isVideoOff)}
                        className={`p-3 rounded-full transition ${isVideoOff ? 'bg-red-500 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
                    >
                        {isVideoOff ? <VideoOff size={20}/> : <Video size={20}/>}
                    </button>
                    <button 
                        onClick={endCall}
                        className="p-3 rounded-full bg-red-600 text-white hover:bg-red-700 transition shadow-lg shadow-red-600/30"
                    >
                        <PhoneOff size={24}/>
                    </button>
                    <button 
                         onClick={() => setShowChat(!showChat)}
                         className={`p-3 rounded-full transition md:hidden ${showChat ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-white'}`}
                    >
                        <MessageSquare size={20}/>
                    </button>
                </div>
            </div>

            {/* Side Chat Panel - Desktop: Always visible if needed, Mobile: Toggled */}
            <div className={`w-full md:w-80 bg-white dark:bg-slate-900 flex flex-col border-l border-gray-200 dark:border-white/10 transition-all duration-300 ${showChat ? 'block' : 'hidden md:block'}`}>
                <div className="p-4 border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-slate-800/50 flex justify-between items-center">
                    <h4 className="font-bold text-primary-adaptive">Consultation Chat</h4>
                    <button className="md:hidden" onClick={() => setShowChat(false)}><X size={20}/></button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 && <p className="text-center text-xs text-muted-adaptive mt-10">Messages will appear here.</p>}
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex flex-col ${msg.type === 'sent' ? 'items-end' : 'items-start'}`}>
                            <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${msg.type === 'sent' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-gray-200 dark:bg-slate-800 text-primary-adaptive rounded-bl-none'}`}>
                                {msg.text}
                            </div>
                            <span className="text-[10px] text-muted-adaptive mt-1 px-1">{msg.time}</span>
                        </div>
                    ))}
                    <div ref={chatEndRef} />
                </div>

                <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-slate-800/50">
                    <div className="relative">
                        <input 
                            type="text" 
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="w-full pl-4 pr-10 py-2 rounded-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:border-indigo-500"
                        />
                        <button type="submit" className="absolute right-2 top-1.5 p-1 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition">
                            <Send size={14} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default VideoConsultationPanel;
