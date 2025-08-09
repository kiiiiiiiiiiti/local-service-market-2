import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  Search, 
  Star, 
  MapPin, 
  Calendar, 
  MessageSquare, 
  User, 
  Home,
  LogOut,
  Clock,
  CheckCircle
} from 'lucide-react';

export function CustomerDashboard({ user, onNavigate, onLogout }) {
  const [activeTab, setActiveTab] = useState('home');
  const [profileData, setProfileData] = useState(user);

  const featuredProviders = [
    {
      id: 1,
      name: 'Sarah Wilson',
      service: 'House Cleaning',
      rating: 4.9,
      reviewCount: 127,
      price: '$25/hour',
      location: 'Downtown',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face',
      verified: true
    },
    {
      id: 2,
      name: 'Mike Rodriguez',
      service: 'Plumbing',
      rating: 4.8,
      reviewCount: 89,
      price: '$45/hour',
      location: 'Midtown',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      verified: true
    },
    {
      id: 3,
      name: 'Jessica Chen',
      service: 'Photography',
      rating: 5.0,
      reviewCount: 156,
      price: '$100/session',
      location: 'Arts District',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      verified: true
    }
  ];

  const upcomingBookings = [
    {
      id: 1,
      provider: 'Sarah Wilson',
      service: 'House Cleaning',
      date: '2024-08-15',
      time: '10:00 AM',
      status: 'confirmed',
      price: '$100',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 2,
      provider: 'Mike Rodriguez',
      service: 'Kitchen Faucet Repair',
      date: '2024-08-18',
      time: '2:00 PM',
      status: 'pending',
      price: '$150',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    }
  ];

  const pastBookings = [
    {
      id: 3,
      provider: 'Jessica Chen',
      service: 'Family Portrait Session',
      date: '2024-07-25',
      time: '11:00 AM',
      status: 'completed',
      price: '$200',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rated: true
    }
  ];

  const conversations = [
    {
      id: 1,
      provider: 'Sarah Wilson',
      lastMessage: 'I can arrive 15 minutes early if that works better for you.',
      timestamp: '2 hours ago',
      unread: true,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 2,
      provider: 'Mike Rodriguez',
      lastMessage: 'Thanks for booking! I have all the parts needed for the repair.',
      timestamp: '1 day ago',
      unread: false,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    }
  ];

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    console.log('Profile updated:', profileData);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="w-64 bg-white shadow-sm">
        <div className="p-6 border-b">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-medium">{user.name}</h3>
              <p className="text-sm text-gray-500">Customer</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <div className="space-y-2">
            <Button
              variant={activeTab === 'home' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('home')}
            >
              <Home className="h-4 w-4 mr-3" />
              Home
            </Button>
            <Button
              variant={activeTab === 'bookings' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('bookings')}
            >
              <Calendar className="h-4 w-4 mr-3" />
              My Bookings
            </Button>
            <Button
              variant={activeTab === 'messages' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('messages')}
            >
              <MessageSquare className="h-4 w-4 mr-3" />
              Messages
            </Button>
            <Button
              variant={activeTab === 'profile' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('profile')}
            >
              <User className="h-4 w-4 mr-3" />
              Profile
            </Button>
          </div>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <Button variant="ghost" className="w-full justify-start text-red-600" onClick={onLogout}>
            <LogOut className="h-4 w-4 mr-3" />
            Sign Out
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm border-b">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold text-gray-900">
              {activeTab === 'home' && 'Dashboard'}
              {activeTab === 'bookings' && 'My Bookings'}
              {activeTab === 'messages' && 'Messages'}
              {activeTab === 'profile' && 'Profile Settings'}
            </h1>
            <div className="flex items-center space-x-4">
              <Button onClick={() => onNavigate('search')}>
                <Search className="h-4 w-4 mr-2" />
                Find Services
              </Button>
            </div>
          </div>
        </header>

        <div className="p-6">
          {activeTab === 'home' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Featured Providers Near You</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {featuredProviders.map((provider) => (
                      <div key={provider.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center space-x-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={provider.avatar} />
                            <AvatarFallback>{provider.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-medium">{provider.name}</h4>
                              {provider.verified && <Badge variant="secondary" className="text-xs">Verified</Badge>}
                            </div>
                            <p className="text-sm text-gray-600">{provider.service}</p>
                            <div className="flex items-center space-x-3 text-xs text-gray-500">
                              <div className="flex items-center">
                                <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                                {provider.rating} ({provider.reviewCount})
                              </div>
                              <div className="flex items-center">
                                <MapPin className="h-3 w-3 mr-1" />
                                {provider.location}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-blue-600">{provider.price}</p>
                          <Button size="sm" className="mt-2" onClick={() => onNavigate('provider-profile')}>
                            View Profile
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage src={booking.avatar} />
                            <AvatarFallback>{booking.provider[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{booking.provider}</h4>
                            <p className="text-sm text-gray-600">{booking.service}</p>
                            <p className="text-xs text-gray-500">{booking.date} at {booking.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(booking.status)}
                          <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                            {booking.status}
                          </Badge>
                          <p className="font-medium">{booking.price}</p>
                          <Button size="sm" variant="outline" onClick={() => onNavigate('chat')}>
                            Message
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Past Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pastBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage src={booking.avatar} />
                            <AvatarFallback>{booking.provider[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{booking.provider}</h4>
                            <p className="text-sm text-gray-600">{booking.service}</p>
                            <p className="text-xs text-gray-500">{booking.date} at {booking.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(booking.status)}
                          <Badge variant="default">Completed</Badge>
                          <p className="font-medium">{booking.price}</p>
                          {!booking.rated && (
                            <Button size="sm">
                              <Star className="h-4 w-4 mr-1" />
                              Rate
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Conversations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {conversations.map((conversation) => (
                      <div key={conversation.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => onNavigate('chat')}>
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage src={conversation.avatar} />
                            <AvatarFallback>{conversation.provider[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h4 className="font-medium">{conversation.provider}</h4>
                            <p className="text-sm text-gray-600 truncate max-w-md">{conversation.lastMessage}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">{conversation.timestamp}</p>
                          {conversation.unread && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-1 ml-auto"></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileUpdate} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                      />
                    </div>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                      Update Profile
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}