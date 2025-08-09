import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { providersAPI, bookingsAPI } from '../services/api';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  Star, 
  MapPin, 
  Calendar, 
  MessageSquare, 
  ArrowLeft,
  Clock,
  Phone,
  Mail,
  CheckCircle
} from 'lucide-react';

export function ProviderProfile({ providerId, onNavigate, onLogout }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [provider, setProvider] = useState(null);
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [bookingData, setBookingData] = useState({
    serviceId: '',
    scheduledDate: '',
    scheduledTime: '',
    serviceDetails: ''
  });

  useEffect(() => {
    const fetchProviderData = async () => {
      try {
        setLoading(true);
        const response = await providersAPI.getById(providerId);
        setProvider(response.data.provider);
        setServices(response.data.services);

        // Get provider's reviews from completed bookings
        const bookingsResponse = await bookingsAPI.getAll({
          provider: providerId,
          status: 'completed',
          hasReview: true
        });
        setReviews(bookingsResponse.data);
      } catch (error) {
        console.error('Provider data fetch error:', error);
        setError('Failed to load provider data');
      } finally {
        setLoading(false);
      }
    };

    if (providerId) {
      fetchProviderData();
    }
  }, [providerId]);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await bookingsAPI.create({
        ...bookingData,
        provider: providerId
      });

      onNavigate('bookings', { booking: response.data });
    } catch (error) {
      console.error('Booking error:', error);
      setError('Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !provider) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (error && !provider) {
    return (
      <div className="p-8 text-center text-red-600">
        {error}
        <Button onClick={() => window.location.reload()} className="mt-4">
          Retry
        </Button>
      </div>
    );
  }

  if (!provider) {
    return <div className="p-8 text-center">Provider not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header 
        className="h-48 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${provider.banner || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=300&fit=crop'})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full relative">
          <Button
            variant="ghost"
            className="absolute top-4 left-4 text-white"
            onClick={() => onNavigate('back')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-24 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Provider Info */}
          <div className="md:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarImage src={provider.avatar} alt={provider.name} />
                    <AvatarFallback>{provider.name[0]}</AvatarFallback>
                  </Avatar>
                  <h1 className="text-2xl font-bold">{provider.name}</h1>
                  <Badge className="mt-2">{provider.category}</Badge>
                  <div className="flex items-center justify-center mt-2">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span className="font-medium">{provider.rating}</span>
                    <span className="text-sm text-gray-500 ml-1">({provider.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center justify-center mt-2 text-gray-500">
                    <MapPin className="h-4 w-4 mr-1" />
                    {provider.location}
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center text-gray-500">
                    <Mail className="h-4 w-4 mr-2" />
                    {provider.email}
                  </div>
                  <div className="flex items-center text-gray-500">
                    <Phone className="h-4 w-4 mr-2" />
                    {provider.phone}
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-medium mb-2">About</h3>
                  <p className="text-gray-500 text-sm">{provider.bio}</p>
                </div>

                {user && user.userType === 'customer' && (
                  <div className="mt-6 space-y-2">
                    <Button 
                      className="w-full"
                      onClick={() => onNavigate('chat', { userId: provider._id })}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Services & Reviews */}
          <div className="md:col-span-2 space-y-8">
            {/* Services */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Services</h2>
              <div className="space-y-4">
                {services.map((service) => (
                  <Card key={service._id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg">{service.title}</h3>
                          <p className="text-gray-500 mt-1">{service.description}</p>
                          <div className="flex items-center mt-4 space-x-4">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 text-gray-400 mr-1" />
                              <span className="text-sm text-gray-500">{service.duration}</span>
                            </div>
                            <Badge>{service.category}</Badge>
                          </div>
                          {service.requirements?.length > 0 && (
                            <div className="mt-4">
                              <h4 className="text-sm font-medium mb-2">Requirements:</h4>
                              <ul className="list-disc list-inside text-sm text-gray-500">
                                {service.requirements.map((req, index) => (
                                  <li key={index}>{req}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">${service.price}</div>
                          <div className="text-sm text-gray-500">per {service.priceType}</div>
                          {user && user.userType === 'customer' && (
                            <Button
                              className="mt-4"
                              onClick={() => setBookingData({
                                ...bookingData,
                                serviceId: service._id
                              })}
                            >
                              Book Now
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Reviews */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Reviews</h2>
              <div className="space-y-4">
                {reviews.map((booking) => (
                  <Card key={booking._id}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarImage src={booking.customer.avatar} alt={booking.customer.name} />
                          <AvatarFallback>{booking.customer.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{booking.customer.name}</h4>
                              <div className="flex items-center mt-1">
                                {[...Array(booking.rating)].map((_, i) => (
                                  <Star key={i} className="h-4 w-4 text-yellow-400" />
                                ))}
                              </div>
                            </div>
                            <span className="text-sm text-gray-500">
                              {new Date(booking.reviewDate).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-gray-600 mt-2">{booking.review}</p>
                          <div className="mt-2 text-sm text-gray-500">
                            Service: {booking.service.title}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {reviews.length === 0 && (
                  <div className="text-center text-gray-500">
                    No reviews yet
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
