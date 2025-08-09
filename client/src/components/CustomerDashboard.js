import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { providersAPI, bookingsAPI } from '../services/api';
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

export function CustomerDashboard({ onNavigate, onLogout }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [featuredProviders, setFeaturedProviders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [profileData, setProfileData] = useState(user);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [providersResponse, bookingsResponse] = await Promise.all([
          providersAPI.getFeatured(),
          bookingsAPI.getAll()
        ]);

        setFeaturedProviders(providersResponse.data);
        setBookings(bookingsResponse.data);
      } catch (error) {
        console.error('Dashboard data fetch error:', error);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleBookingAction = async (bookingId, status) => {
    try {
      await bookingsAPI.updateStatus(bookingId, { status });
      // Refresh bookings after update
      const response = await bookingsAPI.getAll();
      setBookings(response.data);
    } catch (error) {
      console.error('Booking update error:', error);
      setError('Failed to update booking');
    }
  };

  const renderHome = () => (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured Service Providers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredProviders.map((provider) => (
            <Card key={provider._id} className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => onNavigate('provider-profile', { providerId: provider._id })}>
              <CardContent className="p-4">
                <div className="flex items-start space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={provider.avatar} alt={provider.name} />
                    <AvatarFallback>{provider.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold">{provider.name}</h3>
                    <p className="text-sm text-gray-500">{provider.category}</p>
                    <div className="flex items-center mt-2">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span className="text-sm font-medium">{provider.rating}</span>
                      <span className="text-sm text-gray-500 ml-1">({provider.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center mt-1 text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-1" />
                      {provider.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Recent Bookings</h2>
        <div className="space-y-4">
          {bookings.slice(0, 3).map((booking) => (
            <Card key={booking._id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar>
                      <AvatarImage src={booking.provider.avatar} alt={booking.provider.name} />
                      <AvatarFallback>{booking.provider.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{booking.service.title}</h3>
                      <p className="text-sm text-gray-500">with {booking.provider.name}</p>
                      <div className="flex items-center mt-1 text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(booking.scheduledDate).toLocaleDateString()} at {booking.scheduledTime}
                      </div>
                    </div>
                  </div>
                  <Badge variant={
                    booking.status === 'completed' ? 'success' :
                    booking.status === 'confirmed' ? 'default' :
                    booking.status === 'pending' ? 'warning' :
                    'destructive'
                  }>
                    {booking.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );

  const renderBookings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-4">My Bookings</h2>
      <div className="space-y-4">
        {bookings.map((booking) => (
          <Card key={booking._id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src={booking.provider.avatar} alt={booking.provider.name} />
                    <AvatarFallback>{booking.provider.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{booking.service.title}</h3>
                    <p className="text-sm text-gray-500">with {booking.provider.name}</p>
                    <div className="flex items-center mt-1 text-sm">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(booking.scheduledDate).toLocaleDateString()} at {booking.scheduledTime}
                    </div>
                    <div className="flex items-center mt-1 text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      Duration: {booking.service.duration}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="mb-2" variant={
                    booking.status === 'completed' ? 'success' :
                    booking.status === 'confirmed' ? 'default' :
                    booking.status === 'pending' ? 'warning' :
                    'destructive'
                  }>
                    {booking.status}
                  </Badge>
                  <div className="space-x-2">
                    {booking.status === 'confirmed' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleBookingAction(booking._id, 'cancelled')}
                      >
                        Cancel
                      </Button>
                    )}
                    {booking.status === 'completed' && !booking.rating && (
                      <Button
                        size="sm"
                        onClick={() => onNavigate('review', { bookingId: booking._id })}
                      >
                        Leave Review
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onNavigate('chat', { 
                        userId: booking.provider._id,
                        bookingId: booking._id 
                      })}
                    >
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4 mb-6">
            <Avatar className="h-20 w-20">
              <AvatarImage src={profileData.avatar} alt={profileData.name} />
              <AvatarFallback>{profileData.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-semibold">{profileData.name}</h2>
              <p className="text-gray-500">{profileData.email}</p>
            </div>
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              value={profileData.phone}
              disabled
            />
          </div>

          <div>
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={profileData.location}
              disabled
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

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
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold text-gray-900">SkillLink</h1>
              <nav className="flex space-x-4">
                <Button
                  variant={activeTab === 'home' ? 'default' : 'ghost'}
                  onClick={() => setActiveTab('home')}
                >
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Button>
                <Button
                  variant={activeTab === 'bookings' ? 'default' : 'ghost'}
                  onClick={() => setActiveTab('bookings')}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Bookings
                </Button>
                <Button
                  variant={activeTab === 'profile' ? 'default' : 'ghost'}
                  onClick={() => setActiveTab('profile')}
                >
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Button>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => onNavigate('search')}
              >
                <Search className="h-4 w-4 mr-2" />
                Find Services
              </Button>
              <Button
                variant="ghost"
                onClick={onLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'bookings' && renderBookings()}
        {activeTab === 'profile' && renderProfile()}
      </main>
    </div>
  );
}
