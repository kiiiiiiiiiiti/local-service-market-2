# Service Marketplace

A full-stack service marketplace application built with React, Node.js, Express, and MongoDB. This platform connects service providers with customers, allowing them to book and manage services.

## Features

- **User Authentication**: Secure login/registration with JWT tokens
- **Service Management**: Providers can create and manage their services
- **Booking System**: Customers can book services with scheduling
- **Real-time Messaging**: Communication between customers and providers
- **Review System**: Rating and review functionality
- **Search & Filter**: Advanced search with category and location filters
- **Responsive Design**: Modern UI that works on all devices

## Tech Stack

### Frontend
- React 18
- Tailwind CSS
- Axios for API calls
- Lucide React for icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Express-validator for input validation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kiiiiiiiiiiti/local-service-market-2.git
   cd local-service-market-2
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit the `.env` file with your configuration:
   ```
   MONGODB_URI=mongodb://localhost:27017/service-marketplace
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   NODE_ENV=development
   ```

4. **Seed the database**
   ```bash
   npm run seed
   ```

5. **Start the application**
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run server` - Start only the backend server
- `npm run client` - Start only the React frontend
- `npm run build` - Build the React app for production
- `npm run seed` - Seed the database with sample data
- `npm start` - Start the production server

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create a new service
- `GET /api/services/:id` - Get service by ID
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### Bookings
- `GET /api/bookings` - Get user's bookings
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id/status` - Update booking status

### Messages
- `GET /api/messages` - Get user's messages
- `POST /api/messages` - Send a message

## Sample Data

The application comes with pre-seeded data including:

**Users:**
- John Doe (Customer): `john@example.com` / `password123`
- Sarah Wilson (Provider): `sarah@example.com` / `password123`
- Mike Rodriguez (Provider): `mike@example.com` / `password123`
- Jessica Chen (Provider): `jessica@example.com` / `password123`
- Emily Johnson (Customer): `emily@example.com` / `password123`

## Project Structure

```
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utility functions
│   │   └── App.js         # Main App component
│   └── package.json
├── server/                # Node.js backend
│   ├── config/           # Database configuration
│   ├── middleware/       # Custom middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   └── index.js         # Server entry point
├── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.
