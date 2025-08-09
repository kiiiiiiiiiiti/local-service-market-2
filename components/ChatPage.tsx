import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Send, 
  Phone, 
  Video, 
  MoreVertical,
  Users,
  CheckCheck
} from 'lucide-react';

export function ChatPage({ user, userType, onNavigate, onLogout }) {
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  const conversations = [
    {
      id: 1,
      name: 'Sarah Wilson',
      role: 'House Cleaning Specialist',
      lastMessage: 'I can arrive 15 minutes early if that works better for you.',
      timestamp: '2:30 PM',
      unread: 2,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face',
      online: true
    },
    {
      id: 2,
      name: 'Mike Rodriguez',
      role: 'Licensed Plumber',
      lastMessage: 'Thanks for booking! I have all the parts needed for the repair.',
      timestamp: 'Yesterday',
      unread: 0,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      online: false
    }
  ];

  const mockMessages = {
    1: [
      {
        id: 1,
        senderId: selectedConversation,
        text: 'Hi! I saw your booking request for house cleaning on August 15th. I can definitely help you with that.',
        timestamp: '2:15 PM',
        isOwn: false
      },
      {
        id: 2,
        senderId: user.id,
        text: 'Great! What time would work best for you?',
        timestamp: '2:18 PM',
        isOwn: true
      },
      {
        id: 3,
        senderId: selectedConversation,
        text: 'I have availability at 10:00 AM or 2:00 PM. Which would you prefer?',
        timestamp: '2:20 PM',
        isOwn: false
      },
      {
        id: 4,
        senderId: user.id,
        text: '10:00 AM would be perfect. How long do you estimate it will take?',
        timestamp: '2:25 PM',
        isOwn: true
      },
      {
        id: 5,
        senderId: selectedConversation,
        text: 'For a standard cleaning of your home size, I estimate about 2-3 hours. I can arrive 15 minutes early if that works better for you.',
        timestamp: '2:30 PM',
        isOwn: false
      }
    ],
    2: [
      {
        id: 1,
        senderId: selectedConversation,
        text: 'Thanks for booking! I have all the parts needed for the kitchen faucet repair.',
        timestamp: 'Yesterday 3:45 PM',
        isOwn: false
      },
      {
        id: 2,
        senderId: user.id,
        text: 'Perfect! See you tomorrow at 2:00 PM.',
        timestamp: 'Yesterday 4:00 PM',
        isOwn: true
      }
    ]
  };

  useEffect(() => {
    setMessages(mockMessages[selectedConversation] || []);
  }, [selectedConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: messages.length + 1,
      senderId: user.id,
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true
    };

    setMessages([...messages, message]);
    setNewMessage('');

    setTimeout(() => {
      const autoReply = {
        id: messages.length + 2,
        senderId: selectedConversation,
        text: 'Thanks for your message! I\'ll get back to you soon.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: false
      };
      setMessages(prev => [...prev, autoReply]);
    }, 2000);
  };

  const navigateBack = () => {
    if (userType === 'customer') {
      onNavigate('customer-dashboard');
    } else if (userType === 'provider') {
      onNavigate('provider-dashboard');
    } else {
      onNavigate('landing');
    }
  };

  const currentConversation = conversations.find(c => c.id === selectedConversation);

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={navigateBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">SkillLink</span>
              </div>
            </div>
            {user && (
              <div className="flex items-center space-x-4">
                <Button variant="outline" onClick={onLogout}>
                  Sign Out
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        <div className="w-80 bg-white border-r">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Messages</h2>
          </div>
          <div className="overflow-y-auto">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                  selectedConversation === conversation.id ? 'bg-blue-50 border-r-2 border-r-blue-500' : ''
                }`}
                onClick={() => setSelectedConversation(conversation.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar>
                      <AvatarImage src={conversation.avatar} />
                      <AvatarFallback>{conversation.name[0]}</AvatarFallback>
                    </Avatar>
                    {conversation.online && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900 truncate">{conversation.name}</h3>
                      <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{conversation.role}</p>
                    <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                  </div>
                  {conversation.unread > 0 && (
                    <Badge className="bg-blue-500 text-white text-xs">
                      {conversation.unread}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-white">
          {currentConversation ? (
            <>
              <div className="p-4 border-b bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar>
                        <AvatarImage src={currentConversation.avatar} />
                        <AvatarFallback>{currentConversation.name[0]}</AvatarFallback>
                      </Avatar>
                      {currentConversation.online && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{currentConversation.name}</h3>
                      <p className="text-sm text-gray-500">
                        {currentConversation.online ? 'Online now' : 'Last seen yesterday'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.isOwn
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <div className={`flex items-center justify-end mt-1 space-x-1 ${
                        message.isOwn ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        <span className="text-xs">{message.timestamp}</span>
                        {message.isOwn && (
                          <CheckCheck className="h-3 w-3" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-4 border-t bg-white">
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage();
                      }
                    }}
                    className="flex-1"
                  />
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="bg-blue-500 hover:bg-blue-600"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No conversation selected</h3>
                <p>Choose a conversation from the sidebar to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}