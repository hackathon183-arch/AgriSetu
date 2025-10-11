import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    { sender: "bot", text: "👋 Hi there! I'm AgriBot — your smart farming assistant. How can I help today?" },
  ]);

  const chatRef = useRef(null);

  const openChat = () => setIsOpen(true);
  const closeChat = () => setIsOpen(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatRef.current && !chatRef.current.contains(event.target)) {
        closeChat();
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleSend = () => {
    if (message.trim() === "") return;
    setChat([...chat, { sender: "user", text: message }]);
    setMessage("");
    setTimeout(() => {
      setChat((prev) => [
        ...prev,
        { sender: "bot", text: "🤖 I'm still learning! Soon I’ll be able to answer your queries." },
      ]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-[Poppins]">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={chatRef}
            key="chatbox"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-20 right-0 w-80 sm:w-96 h-[480px]
                       bg-gradient-to-br from-[#F9FAFB]/95 to-[#E8F5E9]/90
                       backdrop-blur-2xl border border-[#E0E0E0]/50
                       rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.12)]
                       flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center bg-gradient-to-r from-[#6FCF97] to-[#34D399] text-white px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/4341/4341139.png"
                  alt="bot"
                  className="w-6 h-6 rounded-full"
                />
                <span className="font-semibold text-sm tracking-wide">
                  AgriBot Assistant
                </span>
              </div>
              <button
                onClick={closeChat}
                className="hover:bg-white/20 p-1 rounded-full transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm scroll-smooth">
              {chat.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-2xl max-w-[80%] shadow-sm ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-[#6FCF97] to-[#34D399] text-white rounded-br-none shadow-[#6FCF97]/30"
                        : "bg-white/80 backdrop-blur-md border border-[#E5E7EB] text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-[#E5E7EB]/80 p-3 flex items-center bg-white/60 backdrop-blur-xl">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6FCF97] transition"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button
                onClick={handleSend}
                className="ml-2 bg-gradient-to-r from-[#6FCF97] to-[#34D399] text-white px-3 py-2 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Button (always visible) */}
      <motion.button
        onClick={openChat}
        animate={
          !isOpen
            ? { rotate: [0, 15, -15, 10, -10, 5, 0] } // wave animation when closed
            : {}
        }
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          duration: 1.5,
          ease: "easeInOut",
        }}
        className="bg-gradient-to-br from-[#6FCF97] to-[#34D399] text-white p-4 rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-transform"
      >
        <MessageCircle size={26} />
      </motion.button>
    </div>
  );
};
