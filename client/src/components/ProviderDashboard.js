import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { servicesAPI, bookingsAPI } from '../services/api';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectOption } from './ui/select';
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

export function ProviderDashboard({ onNavigate, onLogout }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    completedBookings: 0,
    totalEarnings: 0,
    averageRating: 0
  });
  const [profileData, setProfileData] = useState(user);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [servicesResponse, bookingsResponse] = await Promise.all([
          servicesAPI.getMyServices(),
          bookingsAPI.getAll()
        ]);

        setServices(servicesResponse.data);
        setBookings(bookingsResponse.data);

        // Calculate stats
        const completed = bookingsResponse.data.filter(b => b.status === 'completed');
        setStats({
          totalBookings: bookingsResponse.data.length,
          completedBookings: completed.length,
          totalEarnings: completed.reduce((sum, b) => sum + b.totalAmount, 0),
          averageRating: user.rating
        });
      } catch (error) {
        console.error('Dashboard data fetch error:', error);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user.rating]);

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

  const handleServiceAction = async (serviceId, action, data = {}) => {
    try {
      if (action === 'delete') {
        await servicesAPI.delete(serviceId);
      } else if (action === 'update') {
        await servicesAPI.update(serviceId, data);
      }
      // Refresh services after update
      const response = await servicesAPI.getMyServices();
      setServices(response.data);
    } catch (error) {
      console.error('Service update error:', error);
      setError('Failed to update service');
    }
  };

  const renderHome = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Bookings</p>
                <h3 className="text-2xl font-bold">{stats.totalBookings}</h3>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Completed Jobs</p>
                <h3 className="text-2xl font-bold">{stats.completedBookings}</h3>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Earnings</p>
                <h3 className="text-2xl font-bold">${stats.totalEarnings}</h3>
              </div>
              <DollarSign className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Average Rating</p>
                <h3 className="text-2xl font-bold">{stats.averageRating}</h3>
              </div>
              <Star className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Recent Bookings</h2>
          <Button onClick={() => setActiveTab('bookings')}>View All</Button>
        </div>
        <div className="space-y-4">
          {bookings.slice(0, 3).map((booking) => (
            <Card key={booking._id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar>
                      <AvatarImage src={booking.customer.avatar} alt={booking.customer.name} />
                      <AvatarFallback>{booking.customer.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{booking.service.title}</h3>
                      <p className="text-sm text-gray-500">by {booking.customer.name}</p>
                      <div className="flex items-center mt-1 text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(booking.scheduledDate).toLocaleDateString()} at {booking.scheduledTime}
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
                      {booking.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleBookingAction(booking._id, 'confirmed')}
                          >
                            Accept
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleBookingAction(booking._id, 'rejected')}
                          >
                            Decline
                          </Button>
                        </>
                      )}
                      {booking.status === 'confirmed' && (
                        <Button
                          size="sm"
                          onClick={() => handleBookingAction(booking._id, 'completed')}
                        >
                          Mark Complete
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onNavigate('chat', { 
                          userId: booking.customer._id,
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
      </section>
    </div>
  );

  const renderServices = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">My Services</h2>
        <Button onClick={() => onNavigate('add-service')}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Service
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => (
          <Card key={service._id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{service.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{service.description}</p>
                  <div className="flex items-center mt-2">
                    <Badge>{service.category}</Badge>
                    <span className="mx-2 text-gray-500">•</span>
                    <span className="text-sm font-medium">${service.price}</span>
                    <span className="text-sm text-gray-500">/{service.priceType}</span>
                  </div>
                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {service.duration}
                  </div>
                </div>
                <div className="space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onNavigate('edit-service', { serviceId: service._id })}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleServiceAction(service._id, 'delete')}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderBookings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-4">All Bookings</h2>
      <div className="space-y-4">
        {bookings.map((booking) => (
          <Card key={booking._id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src={booking.customer.avatar} alt={booking.customer.name} />
                    <AvatarFallback>{booking.customer.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{booking.service.title}</h3>
                    <p className="text-sm text-gray-500">by {booking.customer.name}</p>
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
                    {booking.status === 'pending' && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => handleBookingAction(booking._id, 'confirmed')}
                        >
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleBookingAction(booking._id, 'rejected')}
                        >
                          Decline
                        </Button>
                      </>
                    )}
                    {booking.status === 'confirmed' && (
                      <Button
                        size="sm"
                        onClick={() => handleBookingAction(booking._id, 'completed')}
                      >
                        Mark Complete
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onNavigate('chat', { 
                        userId: booking.customer._id,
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
              <div className="flex items-center mt-2">
                <Star className="h-4 w-4 text-yellow-400 mr-1" />
                <span className="font-medium">{profileData.rating}</span>
                <span className="text-gray-500 ml-1">({profileData.reviewCount} reviews)</span>
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={profileData.bio}
              disabled
            />
          </div>

          <div>
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={profileData.category}
              disabled
            />
          </div>

          <div>
            <Label htmlFor="hourlyRate">Hourly Rate</Label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">$</span>
              <Input
                id="hourlyRate"
                value={profileData.hourlyRate}
                className="pl-8"
                disabled
              />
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

          <Button onClick={() => onNavigate('edit-profile')} className="w-full">
            Edit Profile
          </Button>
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
                  variant={activeTab === 'services' ? 'default' : 'ghost'}
                  onClick={() => setActiveTab('services')}
                >
                  <Briefcase className="h-4 w-4 mr-2" />
                  Services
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
            <Button
              variant="ghost"
              onClick={onLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'services' && renderServices()}
        {activeTab === 'bookings' && renderBookings()}
        {activeTab === 'profile' && renderProfile()}
      </main>
    </div>
  );
}
