import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { messagesAPI } from '../services/api';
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

export function ChatPage({ userId, bookingId, onNavigate, onLogout }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(userId || null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const messagesEndRef = useRef(null);
  const messageListRef = useRef(null);
  const [polling, setPolling] = useState(null);

  // Fetch conversations
  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const response = await messagesAPI.getConversations();
        setConversations(response.data);
        
        // If no conversation is selected and we have conversations, select the first one
        if (!selectedConversation && response.data.length > 0) {
          setSelectedConversation(response.data[0].userId);
        }
      } catch (error) {
        console.error('Fetch conversations error:', error);
        setError('Failed to load conversations');
      }
    };

    fetchConversations();
  }, [selectedConversation]);

  // Fetch messages for selected conversation
  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedConversation) return;

      try {
        setLoading(true);
        const response = await messagesAPI.getMessages(selectedConversation, { page });
        
        if (page === 1) {
          setMessages(response.data);
        } else {
          setMessages(prev => [...response.data, ...prev]);
        }
        
        setHasMore(response.data.length === 50); // Assuming 50 is our page size
      } catch (error) {
        console.error('Fetch messages error:', error);
        setError('Failed to load messages');
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [selectedConversation, page]);

  // Set up polling for new messages
  useEffect(() => {
    if (!selectedConversation) return;

    const pollMessages = async () => {
      try {
        const response = await messagesAPI.getMessages(selectedConversation, { page: 1 });
        if (response.data.length > messages.length) {
          setMessages(response.data);
        }
      } catch (error) {
        console.error('Poll messages error:', error);
      }
    };

    const pollInterval = setInterval(pollMessages, 5000);
    setPolling(pollInterval);

    return () => {
      if (polling) clearInterval(polling);
    };
  }, [selectedConversation, messages.length]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load more messages on scroll
  const handleScroll = () => {
    const { scrollTop } = messageListRef.current;
    if (scrollTop === 0 && hasMore && !loading) {
      setPage(prev => prev + 1);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const response = await messagesAPI.send({
        receiverId: selectedConversation,
        content: newMessage,
        bookingId: bookingId || undefined
      });

      setMessages(prev => [...prev, response.data]);
      setNewMessage('');
    } catch (error) {
      console.error('Send message error:', error);
      setError('Failed to send message');
    }
  };

  const getSelectedUser = () => {
    const conversation = conversations.find(c => c.userId === selectedConversation);
    return conversation?.user;
  };

  if (error) {
    return (
      <div className="p-8 text-center text-red-600">
        {error}
        <Button onClick={() => window.location.reload()} className="mt-4">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="min-h-screen flex">
          {/* Conversations Sidebar */}
          <div className="w-80 bg-white border-r">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  onClick={() => onNavigate('back')}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <h1 className="text-xl font-bold">Messages</h1>
              </div>
            </div>

            <div className="overflow-y-auto h-[calc(100vh-5rem)]">
              {conversations.map((conversation) => (
                <div
                  key={conversation.userId}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                    selectedConversation === conversation.userId ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => setSelectedConversation(conversation.userId)}
                >
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage src={conversation.user.avatar} alt={conversation.user.name} />
                      <AvatarFallback>{conversation.user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium truncate">{conversation.user.name}</h3>
                        <span className="text-xs text-gray-500">
                          {new Date(conversation.lastMessage.createdAt).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 truncate">
                        {conversation.lastMessage.content}
                      </p>
                      {conversation.unreadCount > 0 && (
                        <Badge className="mt-1">{conversation.unreadCount} new</Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {conversations.length === 0 && !loading && (
                <div className="p-4 text-center text-gray-500">
                  No conversations yet
                </div>
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col bg-white">
            {selectedConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage 
                          src={getSelectedUser()?.avatar} 
                          alt={getSelectedUser()?.name} 
                        />
                        <AvatarFallback>{getSelectedUser()?.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h2 className="font-medium">{getSelectedUser()?.name}</h2>
                        <div className="flex items-center">
                          <span className="h-2 w-2 bg-green-400 rounded-full mr-2" />
                          <span className="text-sm text-gray-500">Online</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="icon">
                        <Phone className="h-5 w-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Video className="h-5 w-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div 
                  className="flex-1 overflow-y-auto p-4"
                  ref={messageListRef}
                  onScroll={handleScroll}
                >
                  {loading && page === 1 && (
                    <div className="text-center text-gray-500">Loading messages...</div>
                  )}

                  {messages.map((message, index) => {
                    const isOwn = message.sender._id === user._id;
                    const showAvatar = index === 0 || 
                      messages[index - 1].sender._id !== message.sender._id;

                    return (
                      <div
                        key={message._id}
                        className={`flex items-start space-x-2 mb-4 ${
                          isOwn ? 'flex-row-reverse space-x-reverse' : ''
                        }`}
                      >
                        {showAvatar ? (
                          <Avatar>
                            <AvatarImage 
                              src={message.sender.avatar} 
                              alt={message.sender.name} 
                            />
                            <AvatarFallback>{message.sender.name[0]}</AvatarFallback>
                          </Avatar>
                        ) : (
                          <div className="w-10" /> // Spacer for alignment
                        )}
                        <div
                          className={`rounded-lg p-3 max-w-[70%] ${
                            isOwn 
                              ? 'bg-blue-500 text-white' 
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          {message.content}
                          <div
                            className={`text-xs mt-1 ${
                              isOwn ? 'text-blue-100' : 'text-gray-500'
                            }`}
                          >
                            {new Date(message.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                            {isOwn && message.isRead && (
                              <CheckCheck className="inline h-4 w-4 ml-1" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-4 border-t">
                  <form onSubmit={handleSendMessage} className="flex space-x-2">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1"
                    />
                    <Button type="submit" disabled={!newMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">
                    Select a conversation
                  </h3>
                  <p className="text-gray-500">
                    Choose a conversation from the list to start messaging
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
