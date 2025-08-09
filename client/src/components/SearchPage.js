import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { providersAPI, servicesAPI } from '../services/api';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectOption } from './ui/select';
import { 
  Search, 
  Star, 
  MapPin, 
  ArrowLeft,
  Filter,
  DollarSign
} from 'lucide-react';

export function SearchPage({ onNavigate, onLogout }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    location: '',
    minRating: '',
    maxPrice: ''
  });
  const [categories, setCategories] = useState([]);
  const [providers, setProviders] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [categoriesResponse, providersResponse] = await Promise.all([
          providersAPI.getCategories(),
          providersAPI.getAll()
        ]);

        setCategories(categoriesResponse.data);
        setProviders(providersResponse.data);
      } catch (error) {
        console.error('Search data fetch error:', error);
        setError('Failed to load search data');
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const handleSearch = async () => {
    try {
      setLoading(true);
      setError('');

      const [providersResponse, servicesResponse] = await Promise.all([
        providersAPI.getAll({
          search: searchQuery,
          category: filters.category,
          location: filters.location,
          minRating: filters.minRating,
          maxPrice: filters.maxPrice
        }),
        servicesAPI.getAll({
          search: searchQuery,
          category: filters.category,
          minPrice: filters.maxPrice ? parseFloat(filters.maxPrice) : undefined
        })
      ]);

      setProviders(providersResponse.data);
      setServices(servicesResponse.data);
    } catch (error) {
      console.error('Search error:', error);
      setError('Failed to perform search');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Debounce search
    const timer = setTimeout(() => {
      handleSearch();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, filters]);

  const renderProvider = (provider) => (
    <Card 
      key={provider._id}
      className="cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => onNavigate('provider-profile', { providerId: provider._id })}
    >
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={provider.avatar} alt={provider.name} />
            <AvatarFallback>{provider.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg">{provider.name}</h3>
                <Badge className="mt-1">{provider.category}</Badge>
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 mr-1" />
                <span className="font-medium">{provider.rating}</span>
                <span className="text-sm text-gray-500 ml-1">({provider.reviewCount})</span>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">{provider.bio}</p>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-4 w-4 mr-1" />
                {provider.location}
              </div>
              <div className="text-sm font-medium">
                ${provider.hourlyRate}/hour
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderService = (service) => (
    <Card 
      key={service._id}
      className="cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => onNavigate('provider-profile', { providerId: service.provider._id })}
    >
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={service.provider.avatar} alt={service.provider.name} />
            <AvatarFallback>{service.provider.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg">{service.title}</h3>
                <p className="text-sm text-gray-500">by {service.provider.name}</p>
                <Badge className="mt-1">{service.category}</Badge>
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 mr-1" />
                <span className="font-medium">{service.provider.rating}</span>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">{service.description}</p>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-4 w-4 mr-1" />
                {service.provider.location}
              </div>
              <div className="text-sm font-medium">
                ${service.price}/{service.priceType}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading && !providers.length) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (error && !providers.length) {
    return (
      <div className="p-8 text-center text-red-600">
        {error}
        <Button onClick={handleSearch} className="mt-4">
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
            <Button
              variant="ghost"
              onClick={() => onNavigate('back')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Find Services</h1>
            <div className="w-[100px]" /> {/* Spacer for alignment */}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search providers or services..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-[180px]"
              >
                <SelectOption value="all">All Categories</SelectOption>
                {categories.map((category) => (
                  <SelectOption key={category} value={category}>
                    {category}
                  </SelectOption>
                ))}
              </Select>

              <Input
                placeholder="Location"
                className="w-[180px]"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              />

              <Input
                type="number"
                placeholder="Max Price"
                className="w-[150px]"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              />
            </div>
          </div>

          {loading && <div className="text-center text-gray-500">Searching...</div>}
          
          {error && <div className="text-center text-red-600 mb-4">{error}</div>}

          <div className="space-y-6">
            {providers.map(renderProvider)}
            {services.map(renderService)}
            
            {!loading && !error && providers.length === 0 && services.length === 0 && (
              <div className="text-center text-gray-500">
                No results found. Try adjusting your search or filters.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
