require('dotenv').config();
const connectDB = require('./config/db');
const seedData = require('./utils/seedData');

const runSeeder = async () => {
  try {
    console.log('🚀 Starting database seeder...');
    
    // Connect to database
    await connectDB();
    
    // Run the seeder
    await seedData();
    
    console.log('🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

// Run the seeder
runSeeder();
