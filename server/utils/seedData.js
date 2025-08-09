const User = require('../models/User');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const Message = require('../models/Message');

const seedData = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Service.deleteMany({});
    await Booking.deleteMany({});
    await Message.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create sample users
    const users = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        userType: 'customer',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      },
      {
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        password: 'password123',
        phone: '+1 (555) 234-5678',
        location: 'Downtown San Francisco',
        userType: 'provider',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face',
        isVerified: true,
        rating: 4.9,
        reviewCount: 127,
        bio: 'Professional house cleaning service with 5+ years of experience. Fully insured and bonded.',
        hourlyRate: 25,
        category: 'House Cleaning'
      },
      {
        name: 'Mike Rodriguez',
        email: 'mike@example.com',
        password: 'password123',
        phone: '+1 (555) 345-6789',
        location: 'Midtown San Francisco',
        userType: 'provider',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        isVerified: true,
        rating: 4.8,
        reviewCount: 89,
        bio: 'Licensed plumber specializing in residential repairs and installations.',
        hourlyRate: 45,
        category: 'Plumbing'
      },
      {
        name: 'Jessica Chen',
        email: 'jessica@example.com',
        password: 'password123',
        phone: '+1 (555) 456-7890',
        location: 'Arts District',
        userType: 'provider',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        isVerified: true,
        rating: 5.0,
        reviewCount: 156,
        bio: 'Professional photographer for events, portraits, and commercial work.',
        hourlyRate: 100,
        category: 'Photography'
      },
      {
        name: 'Emily Johnson',
        email: 'emily@example.com',
        password: 'password123',
        phone: '+1 (555) 567-8901',
        location: 'Marina District',
        userType: 'customer',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face'
      }
    ]);

    console.log(`👥 Created ${users.length} users`);

    // Create sample services
    const services = await Service.create([
      {
        provider: users[1]._id, // Sarah Wilson
        title: 'Standard House Cleaning',
        description: 'Complete cleaning of your home including kitchen, bathrooms, and living areas. Professional service with attention to detail.',
        category: 'House Cleaning',
        price: 25,
        priceType: 'hourly',
        duration: '2-3 hours',
        tags: ['cleaning', 'housekeeping', 'professional'],
        requirements: ['Access to cleaning supplies', 'Clear workspace']
      },
      {
        provider: users[1]._id, // Sarah Wilson
        title: 'Deep Cleaning',
        description: 'Thorough deep cleaning service perfect for move-ins or seasonal cleaning. Includes detailed work on all surfaces.',
        category: 'House Cleaning',
        price: 40,
        priceType: 'hourly',
        duration: '4-6 hours',
        tags: ['deep cleaning', 'move-in', 'seasonal'],
        requirements: ['Access to cleaning supplies', 'Clear workspace', 'Extra time']
      },
      {
        provider: users[2]._id, // Mike Rodriguez
        title: 'Plumbing Repair',
        description: 'Professional plumbing repair services for leaks, clogs, and fixture installations. Licensed and insured.',
        category: 'Plumbing',
        price: 45,
        priceType: 'hourly',
        duration: '1-3 hours',
        tags: ['plumbing', 'repair', 'licensed'],
        requirements: ['Access to water shut-off', 'Clear work area']
      },
      {
        provider: users[2]._id, // Mike Rodriguez
        title: 'Fixture Installation',
        description: 'Installation of new faucets, toilets, sinks, and other plumbing fixtures. Professional installation guaranteed.',
        category: 'Plumbing',
        price: 60,
        priceType: 'fixed',
        duration: '2-4 hours',
        tags: ['installation', 'fixtures', 'new'],
        requirements: ['New fixtures provided', 'Clear work area']
      },
      {
        provider: users[3]._id, // Jessica Chen
        title: 'Portrait Photography',
        description: 'Professional portrait photography sessions for individuals, families, and corporate headshots.',
        category: 'Photography',
        price: 100,
        priceType: 'session',
        duration: '1-2 hours',
        tags: ['portraits', 'professional', 'headshots'],
        requirements: ['Outdoor location or studio access', 'Good lighting']
      },
      {
        provider: users[3]._id, // Jessica Chen
        title: 'Event Photography',
        description: 'Complete event photography coverage for weddings, parties, corporate events, and special occasions.',
        category: 'Photography',
        price: 200,
        priceType: 'session',
        duration: '4-8 hours',
        tags: ['events', 'weddings', 'parties'],
        requirements: ['Event venue access', 'Good lighting conditions']
      }
    ]);

    console.log(`🔧 Created ${services.length} services`);

    // Create sample bookings
    const bookings = await Booking.create([
      {
        customer: users[0]._id, // John Doe
        provider: users[1]._id, // Sarah Wilson
        service: services[0]._id, // Standard House Cleaning
        scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        scheduledTime: '10:00 AM',
        status: 'confirmed',
        totalAmount: 75,
        serviceDetails: 'Standard cleaning for 2-bedroom apartment',
        paymentStatus: 'paid'
      },
      {
        customer: users[4]._id, // Emily Johnson
        provider: users[2]._id, // Mike Rodriguez
        service: services[2]._id, // Plumbing Repair
        scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        scheduledTime: '2:00 PM',
        status: 'pending',
        totalAmount: 90,
        serviceDetails: 'Fix leaky kitchen faucet',
        paymentStatus: 'pending'
      }
    ]);

    console.log(`📅 Created ${bookings.length} bookings`);

    // Create sample messages
    const messages = await Message.create([
      {
        sender: users[0]._id, // John Doe
        receiver: users[1]._id, // Sarah Wilson
        content: 'Hi Sarah, I have a 2-bedroom apartment that needs cleaning. Are you available next week?',
        messageType: 'text'
      },
      {
        sender: users[1]._id, // Sarah Wilson
        receiver: users[0]._id, // John Doe
        content: 'Hi John! Yes, I have availability next week. What day works best for you?',
        messageType: 'text'
      },
      {
        sender: users[4]._id, // Emily Johnson
        receiver: users[2]._id, // Mike Rodriguez
        content: 'Hi Mike, I have a leaky faucet that needs fixing. Can you help?',
        messageType: 'text'
      }
    ]);

    console.log(`💬 Created ${messages.length} messages`);

    console.log('✅ Database seeding completed successfully!');
    
    return {
      users,
      services,
      bookings,
      messages
    };

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
};

module.exports = seedData;
