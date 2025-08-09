import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Calendar } from './ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Star, 
  MapPin, 
  Shield, 
  Calendar as CalendarIcon,
  Clock,
  MessageSquare,
  ArrowLeft,
  CheckCircle,
  Users
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProviderProfile({ user, userType, onNavigate, onLogout }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [serviceDetails, setServiceDetails] = useState('');
  const [showBookingModal, setShowBookingModal] = useState(false);

  const provider = {
    id: 1,
    name: 'Sarah Wilson',
    service: 'Professional House Cleaning',
    rating: 4.9,
    reviewCount: 127,
    location: 'Downtown San Francisco',
    joinedDate: 'March 2022',
    responseTime: '< 1 hour',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face',
    banner: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=300&fit=crop',
    bio: 'Professional house cleaning service with over 5 years of experience. I pride myself on attention to detail and creating spotless, comfortable living spaces for my clients. Fully insured and bonded for your peace of mind.',
    services: [
      {
        id: 1,
        title: 'Standard House Cleaning',
        description: 'Complete cleaning of your home including kitchen, bathrooms, and living areas',
        price: 25,
        duration: '2-3 hours'
      },
      {
        id: 2,
        title: 'Deep Cleaning',
        description: 'Thorough deep cleaning service perfect for move-ins or seasonal cleaning',
        price: 40,
        duration: '4-6 hours'
      }
    ],
    portfolio: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1562113530-57ba35cea738?w=300&h=200&fit=crop'
    ]
  };

  const reviews = [
    {
      id: 1,
      customer: 'Emily Johnson',
      rating: 5,
      comment: 'Sarah did an amazing job! My house has never been cleaner. She was professional, thorough, and very trustworthy. Will definitely book again.',
      date: '2024-08-01',
      service: 'Standard House Cleaning',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 2,
      customer: 'Michael Chen',
      rating: 5,
      comment: 'Excellent deep cleaning service! Sarah went above and beyond, cleaning areas I never even thought about. Highly recommend!',
      date: '2024-07-28',
      service: 'Deep Cleaning',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    }
  ];

  const availableTimes = [
    '9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  const handleBookingSubmit = () => {
    if (!selectedDate || !selectedTime || !selectedService) {
      alert('Please fill in all required fields');
      return;
    }

    const bookingData = {
      provider: provider.name,
      service: selectedService,
      date: selectedDate.toDateString(),
      time: selectedTime,
      details: serviceDetails
    };

    console.log('Booking submitted:', bookingData);
    setShowBookingModal(false);
    alert('Booking request sent! Sarah will respond within 1 hour.');
  };

  const navigateBack = () => {
    onNavigate('search');
  };

  const calculatePrice = () => {
    const service = provider.services.find(s => s.title === selectedService);
    return service ? service.price : 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={navigateBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Search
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Card className="mb-6">
          <div className="relative">
            <ImageWithFallback
              src={provider.banner}
              alt="Provider banner"
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-t-lg" />
          </div>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start justify-between">
              <div className="flex items-start space-x-4 mb-4 md:mb-0">
                <Avatar className="h-20 w-20 border-4 border-white -mt-10 relative">
                  <AvatarImage src={provider.avatar} />
                  <AvatarFallback>{provider.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <h1 className="text-2xl font-bold text-gray-900">{provider.name}</h1>
                    {provider.verified && (
                      <Badge className="bg-green-50 text-green-700">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-lg text-blue-600 font-medium mb-2">{provider.service}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                      {provider.rating} ({provider.reviewCount} reviews)
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {provider.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      Responds in {provider.responseTime}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button variant="outline" onClick={() => onNavigate('chat')}>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message
                </Button>
                <Dialog open={showBookingModal} onOpenChange={setShowBookingModal}>
                  <DialogTrigger asChild>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      Book Service
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Book a Service</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Select Service</Label>
                        <Select value={selectedService} onValueChange={setSelectedService}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {provider.services.map((service) => (
                              <SelectItem key={service.id} value={service.title}>
                                {service.title} - ${service.price}/hour
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Select Date</Label>
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date()}
                          className="rounded-md border"
                        />
                      </div>

                      <div>
                        <Label>Select Time</Label>
                        <Select value={selectedTime} onValueChange={setSelectedTime}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a time" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableTimes.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Service Details (Optional)</Label>
                        <Textarea
                          placeholder="Any special requirements or details..."
                          value={serviceDetails}
                          onChange={(e) => setServiceDetails(e.target.value)}
                          rows={3}
                        />
                      </div>

                      {selectedService && (
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span>Estimated Cost:</span>
                            <span className="font-semibold">${calculatePrice()}/hour</span>
                          </div>
                        </div>
                      )}

                      <Button onClick={handleBookingSubmit} className="w-full bg-blue-600 hover:bg-blue-700">
                        Send Booking Request
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>About {provider.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{provider.bio}</p>
                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  Joined SkillLink in {provider.joinedDate}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Services Offered</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {provider.services.map((service) => (
                    <div key={service.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">{service.title}</h4>
                        <div className="text-right">
                          <p className="font-semibold text-blue-600">${service.price}/hour</p>
                          <p className="text-xs text-gray-500">{service.duration}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Work Gallery</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {provider.portfolio.map((image, index) => (
                    <ImageWithFallback
                      key={index}
                      src={image}
                      alt={`Work sample ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Reviews ({provider.reviewCount})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b pb-6 last:border-b-0">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback>{review.customer[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h5 className="font-medium">{review.customer}</h5>
                            <div className="flex">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{review.comment}</p>
                          <div className="flex items-center space-x-3 text-xs text-gray-500">
                            <span>{review.date}</span>
                            <span>•</span>
                            <span>{review.service}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Provider Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Response Time</span>
                  <span className="font-medium">{provider.responseTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Reviews</span>
                  <span className="font-medium">{provider.reviewCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Rating</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    <span className="font-medium">{provider.rating}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Member Since</span>
                  <span className="font-medium">{provider.joinedDate}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ready to Book?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-600">
                  Get in touch with {provider.name} to discuss your project and schedule a service.
                </p>
                <Dialog open={showBookingModal} onOpenChange={setShowBookingModal}>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Book Now
                    </Button>
                  </DialogTrigger>
                </Dialog>
                <Button variant="outline" className="w-full" onClick={() => onNavigate('chat')}>
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}