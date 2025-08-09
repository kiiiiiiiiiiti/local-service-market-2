import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Star, 
  DollarSign, 
  Calendar, 
  MessageSquare, 
  User, 
  Home,
  Briefcase,
  LogOut,
  Clock,
  CheckCircle,
  Plus,
  Edit,
  TrendingUp
} from 'lucide-react';

export function ProviderDashboard({ user, onNavigate, onLogout }) {
  const [activeTab, setActiveTab] = useState('home');
  const [profileData, setProfileData] = useState({
    ...user,
    bio: 'Professional house cleaning service with 5+ years of experience. Fully insured and bonded.',
    hourlyRate: 25,
    category: 'House Cleaning'
  });

  const [services, setServices] = useState([
    {
      id: 1,
      title: 'Standard House Cleaning',
      description: 'Complete cleaning of your home including kitchen, bathrooms, and living areas',
      price: 25,
      duration: '2-3 hours',
      category: 'House Cleaning'
    },
    {
      id: 2,
      title: 'Deep Cleaning',
      description: 'Thorough deep cleaning service perfect for move-ins or seasonal cleaning',
      price: 40,
      duration: '4-6 hours',
      category: 'House Cleaning'
    }
  ]);

  const bookingRequests = [
    {
      id: 1,
      customer: 'John Smith',
      service: 'Standard House Cleaning',
      date: '2024-08-15',
      time: '10:00 AM',
      status: 'pending',
      price: '$100',
      address: '123 Main St, Apt 4B',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 2,
      customer: 'Emily Davis',
      service: 'Deep Cleaning',
      date: '2024-08-18',
      time: '9:00 AM',
      status: 'confirmed',
      price: '$200',
      address: '456 Oak Avenue',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    }
  ];

  const recentReviews = [
    {
      id: 1,
      customer: 'Sarah Johnson',
      rating: 5,
      comment: 'Excellent service! Very thorough and professional.',
      date: '2024-08-05',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 2,
      customer: 'Mike Wilson',
      rating: 5,
      comment: 'Always reliable and does amazing work. Highly recommend!',
      date: '2024-08-03',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    }
  ];

  const earnings = {
    thisMonth: 1250,
    lastMonth: 980,
    thisWeek: 350,
    totalEarnings: 15600
  };

  const handleServiceAction = (action, serviceId = null) => {
    switch (action) {
      case 'add':
        const newService = {
          id: services.length + 1,
          title: 'New Service',
          description: 'Service description',
          price: 30,
          duration: '2 hours',
          category: 'House Cleaning'
        };
        setServices([...services, newService]);
        break;
      case 'edit':
        console.log('Edit service:', serviceId);
        break;
      default:
        break;
    }
  };

  const handleBookingResponse = (bookingId, response) => {
    console.log(`${response} booking:`, bookingId);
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
              <p className="text-sm text-gray-500">Service Provider</p>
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
              Dashboard
            </Button>
            <Button
              variant={activeTab === 'services' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('services')}
            >
              <Briefcase className="h-4 w-4 mr-3" />
              My Services
            </Button>
            <Button
              variant={activeTab === 'bookings' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('bookings')}
            >
              <Calendar className="h-4 w-4 mr-3" />
              Bookings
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
              {activeTab === 'home' && 'Provider Dashboard'}
              {activeTab === 'services' && 'My Services'}
              {activeTab === 'bookings' && 'Bookings'}
              {activeTab === 'messages' && 'Messages'}
              {activeTab === 'profile' && 'Profile & Portfolio'}
            </h1>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="text-green-600 bg-green-50">
                <Star className="h-3 w-3 mr-1 fill-current" />
                4.9 Rating
              </Badge>
            </div>
          </div>
        </header>

        <div className="p-6">
          {activeTab === 'home' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">This Month</p>
                        <p className="text-2xl font-bold text-green-600">${earnings.thisMonth}</p>
                      </div>
                      <DollarSign className="h-8 w-8 text-green-600" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      <TrendingUp className="h-3 w-3 inline mr-1" />
                      +27% from last month
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">This Week</p>
                        <p className="text-2xl font-bold">${earnings.thisWeek}</p>
                      </div>
                      <Calendar className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Earnings</p>
                        <p className="text-2xl font-bold">${earnings.totalEarnings}</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Avg Rating</p>
                        <p className="text-2xl font-bold">4.9</p>
                      </div>
                      <Star className="h-8 w-8 text-yellow-500 fill-current" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentReviews.map((review) => (
                      <div key={review.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                        <Avatar>
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback>{review.customer[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium">{review.customer}</h4>
                            <div className="flex">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">{review.comment}</p>
                          <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Your Services</h2>
                <Button onClick={() => handleServiceAction('add')}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Service
                </Button>
              </div>

              <div className="grid gap-4">
                {services.map((service) => (
                  <Card key={service.id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold mb-2">{service.title}</h3>
                          <p className="text-gray-600 mb-3">{service.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>${service.price}/hour</span>
                            <span>Duration: {service.duration}</span>
                            <Badge variant="outline">{service.category}</Badge>
                          </div>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleServiceAction('edit', service.id)}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Booking Requests</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {bookingRequests.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage src={booking.avatar} />
                            <AvatarFallback>{booking.customer[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{booking.customer}</h4>
                            <p className="text-sm text-gray-600">{booking.service}</p>
                            <p className="text-xs text-gray-500">{booking.date} at {booking.time}</p>
                            <p className="text-xs text-gray-500">{booking.address}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(booking.status)}
                          <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                            {booking.status}
                          </Badge>
                          <p className="font-medium">{booking.price}</p>
                          {booking.status === 'pending' && (
                            <div className="flex space-x-2">
                              <Button 
                                size="sm" 
                                onClick={() => handleBookingResponse(booking.id, 'accept')}
                              >
                                Accept
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleBookingResponse(booking.id, 'decline')}
                              >
                                Decline
                              </Button>
                            </div>
                          )}
                          <Button size="sm" variant="outline" onClick={() => onNavigate('chat')}>
                            Message
                          </Button>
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
                  <div className="text-center py-8 text-gray-500">
                    <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No recent messages</p>
                    <p className="text-sm">Messages from customers will appear here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Professional Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Business Name / Full Name</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Service Category</Label>
                    <Select value={profileData.category} onValueChange={(value) => setProfileData({...profileData, category: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="House Cleaning">House Cleaning</SelectItem>
                        <SelectItem value="Plumbing">Plumbing</SelectItem>
                        <SelectItem value="Photography">Photography</SelectItem>
                        <SelectItem value="Tutoring">Tutoring</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="bio">Professional Bio</Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                      rows={4}
                    />
                  </div>
                  <div>
                    <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
                    <Input
                      id="hourlyRate"
                      type="number"
                      value={profileData.hourlyRate}
                      onChange={(e) => setProfileData({...profileData, hourlyRate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Service Area</Label>
                    <Input
                      id="location"
                      value={profileData.location}
                      onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                    />
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Update Profile
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}