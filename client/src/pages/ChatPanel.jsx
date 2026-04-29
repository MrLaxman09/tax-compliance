import { useEffect, useRef, useState, useCallback } from "react";
import { Send, Search, Phone, Video, MoreVertical } from "lucide-react";

import socket from "../socket";
import API from "../api/api";

const dummyChats = [
  {
    _id: "1",
    name: "Rahul Accountant",
    role: "Senior Accountant",
    online: true,
    lastMessage: "Please upload your GST invoices.",
    unread: 2,
  },
  {
    _id: "2",
    name: "Tax Manager",
    role: "Tax Consultant",
    online: false,
    lastMessage: "Your filing is completed.",
    unread: 0,
  },
];

export default function ChatPanel() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [selectedChat, setSelectedChat] = useState(dummyChats[0]);

  const [messages, setMessages] = useState([]);

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // AUTO SCROLL
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // SOCKET CONNECT
  useEffect(() => {
    socket.connect();

    socket.emit("join", user?._id);

    socket.on("receiveMessage", (newMessage) => {
      setMessages((prev) => [...prev, newMessage]);
    });

    return () => {
      socket.off("receiveMessage");
      socket.disconnect();
    };
  }, [user?._id]);

  // LOAD MESSAGES
  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);

      const response = await API.get(`/chat/${selectedChat._id}`);

      setMessages(response.data.messages || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [selectedChat]);

  useEffect(() => {
    setTimeout(() => fetchMessages(), 0);
  }, [selectedChat, fetchMessages]);

  // SEND MESSAGE
  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const newMessage = {
      chatId: selectedChat._id,
      sender: user._id,
      text: message,
      createdAt: new Date(),
    };

    // UI UPDATE
    setMessages((prev) => [...prev, newMessage]);

    // SOCKET
    socket.emit("sendMessage", {
      ...newMessage,
      receiverId: selectedChat._id,
    });

    try {
      await API.post("/chat/send", {
        chatId: selectedChat._id,
        text: message,
      });
    } catch (error) {
      console.log(error);
    }

    setMessage("");
  };

  return (
    <div className="h-screen bg-[#111b21] flex overflow-hidden">
      {/* SIDEBAR */}
      <div className="w-[380px] bg-[#202c33] border-r border-[#2a3942] flex flex-col">
        {/* TOP */}
        <div className="p-4 border-b border-[#2a3942] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0)}
            </div>

            <div>
              <h2 className="text-white font-semibold">Chats</h2>
              <p className="text-xs text-gray-400">GST Support System</p>
            </div>
          </div>

          <MoreVertical className="text-gray-400" size={20} />
        </div>

        {/* SEARCH */}
        <div className="p-3 border-b border-[#2a3942]">
          <div className="bg-[#2a3942] rounded-lg px-3 py-2 flex items-center gap-2">
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search chats"
              className="bg-transparent outline-none text-white text-sm w-full"
            />
          </div>
        </div>

        {/* CHAT LIST */}
        <div className="flex-1 overflow-y-auto">
          {dummyChats.map((chat) => (
            <div
              key={chat._id}
              onClick={() => setSelectedChat(chat)}
              className={`p-4 cursor-pointer border-b border-[#2a3942] hover:bg-[#2a3942] transition ${
                selectedChat._id === chat._id ? "bg-[#2a3942]" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold">
                    {chat.name.charAt(0)}
                  </div>

                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-[#202c33]" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h3 className="text-white font-medium truncate">
                      {chat.name}
                    </h3>

                    <span className="text-xs text-gray-400">2:30 PM</span>
                  </div>

                  <p className="text-sm text-gray-400 truncate mt-1">
                    {chat.lastMessage}
                  </p>
                </div>

                {chat.unread > 0 && (
                  <div className="bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {chat.unread}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col bg-[#0b141a]">
        {/* CHAT HEADER */}
        <div className="bg-[#202c33] px-6 py-4 border-b border-[#2a3942] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold">
                {selectedChat.name.charAt(0)}
              </div>

              {selectedChat.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-[#202c33]" />
              )}
            </div>

            <div>
              <h3 className="text-white font-semibold">{selectedChat.name}</h3>

              <p className="text-xs text-gray-400">
                {selectedChat.online ? "Online" : "Offline"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <Phone
              className="text-gray-400 cursor-pointer hover:text-white"
              size={20}
            />

            <Video
              className="text-gray-400 cursor-pointer hover:text-white"
              size={20}
            />

            <MoreVertical
              className="text-gray-400 cursor-pointer hover:text-white"
              size={20}
            />
          </div>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {loading ? (
            <div className="text-white">Loading...</div>
          ) : (
            messages.map((msg, index) => {
              const isMine =
                msg.sender === user._id || msg.sender?._id === user._id;

              return (
                <div
                  key={index}
                  className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[70%] px-4 py-3 rounded-2xl shadow ${
                      isMine
                        ? "bg-[#005c4b] text-white rounded-br-sm"
                        : "bg-[#202c33] text-white rounded-bl-sm"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>

                    <div className="flex justify-end mt-1">
                      <span className="text-[11px] text-gray-300">
                        {new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* INPUT */}
        <div className="bg-[#202c33] p-4 border-t border-[#2a3942]">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Type a message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage();
                }
              }}
              className="flex-1 bg-[#2a3942] text-white rounded-full px-5 py-3 outline-none"
            />

            <button
              onClick={handleSendMessage}
              className="w-12 h-12 rounded-full bg-teal-600 hover:bg-teal-700 transition flex items-center justify-center"
            >
              <Send size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
