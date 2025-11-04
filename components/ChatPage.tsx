'use client';

import { useState } from 'react';
import { Search, Send, Paperclip, Image as ImageIcon, MoreVertical, ArrowLeft, Check, CheckCheck } from 'lucide-react';

interface Chat {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
  isGroup?: boolean;
}

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
}

export default function ChatPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  const [messageInput, setMessageInput] = useState('');

  const [chats] = useState<Chat[]>([
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: '👩‍💼',
      lastMessage: 'Thanks for the feedback on the proposal!',
      timestamp: '10:30 AM',
      unread: 2,
      online: true,
    },
    {
      id: 2,
      name: 'Marketing Team',
      avatar: '👥',
      lastMessage: 'John: The campaign is ready to launch',
      timestamp: '9:15 AM',
      unread: 5,
      online: false,
      isGroup: true,
    },
    {
      id: 3,
      name: 'Michael Chen',
      avatar: '👨‍💻',
      lastMessage: 'Can we schedule a call tomorrow?',
      timestamp: 'Yesterday',
      unread: 0,
      online: true,
    },
    {
      id: 4,
      name: 'Emily Rodriguez',
      avatar: '👩‍🎨',
      lastMessage: 'I loved your presentation!',
      timestamp: 'Monday',
      unread: 0,
      online: false,
    },
    {
      id: 5,
      name: 'David Martinez',
      avatar: '👨‍💼',
      lastMessage: 'Let me know if you need anything',
      timestamp: 'Sunday',
      unread: 1,
      online: true,
    },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hey! Did you get a chance to review the proposal?',
      sender: 'other',
      timestamp: '10:15 AM',
      status: 'read',
    },
    {
      id: 2,
      text: 'Yes, I just finished reviewing it. Looks great overall!',
      sender: 'me',
      timestamp: '10:20 AM',
      status: 'read',
    },
    {
      id: 3,
      text: 'I have a few suggestions for the timeline section though',
      sender: 'me',
      timestamp: '10:21 AM',
      status: 'read',
    },
    {
      id: 4,
      text: 'Thanks for the feedback on the proposal!',
      sender: 'other',
      timestamp: '10:30 AM',
      status: 'delivered',
    },
  ]);

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: messageInput,
        sender: 'me',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'sent',
      };
      setMessages([...messages, newMessage]);
      setMessageInput('');

      // Simulate message delivery
      setTimeout(() => {
        setMessages(prev => prev.map(msg =>
          msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
        ));
      }, 1000);
    }
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const MessageStatus = ({ status }: { status: Message['status'] }) => {
    if (status === 'sent') return <Check size={14} className="text-gray-400" />;
    if (status === 'delivered') return <CheckCheck size={14} className="text-gray-400" />;
    return <CheckCheck size={14} className="text-primary-600" />;
  };

  if (selectedChat) {
    const currentChat = chats.find(c => c.id === selectedChat);

    return (
      <div className="flex flex-col h-screen bg-white">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setSelectedChat(null)}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="text-3xl">{currentChat?.avatar}</div>
          <div className="flex-1">
            <h2 className="font-semibold text-gray-900">{currentChat?.name}</h2>
            <p className="text-sm text-gray-600">
              {currentChat?.online ? 'Active now' : 'Offline'}
            </p>
          </div>
          <button className="text-gray-600 hover:text-gray-900">
            <MoreVertical size={24} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                  message.sender === 'me'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-900'
                }`}
              >
                <p className="break-words">{message.text}</p>
                <div className={`flex items-center gap-1 justify-end mt-1 text-xs ${
                  message.sender === 'me' ? 'text-primary-100' : 'text-gray-600'
                }`}>
                  <span>{message.timestamp}</span>
                  {message.sender === 'me' && <MessageStatus status={message.status} />}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 p-4 pb-20">
          <div className="flex items-center gap-2">
            <button className="text-gray-600 hover:text-primary-600">
              <Paperclip size={24} />
            </button>
            <button className="text-gray-600 hover:text-primary-600">
              <ImageIcon size={24} />
            </button>
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              onClick={handleSendMessage}
              disabled={!messageInput.trim()}
              className="bg-primary-600 text-white p-3 rounded-full hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Messages</h1>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="divide-y divide-gray-200">
        {filteredChats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => setSelectedChat(chat.id)}
            className="w-full px-4 py-4 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
          >
            <div className="relative">
              <div className="text-4xl">{chat.avatar}</div>
              {chat.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-gray-900 truncate">
                  {chat.name}
                  {chat.isGroup && <span className="ml-1 text-xs text-gray-500">(Group)</span>}
                </h3>
                <span className="text-xs text-gray-500 ml-2">{chat.timestamp}</span>
              </div>
              <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
            </div>

            {chat.unread > 0 && (
              <div className="bg-primary-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {chat.unread}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
