import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import users from '../data/users.js';
import products from '../data/products.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

let mongoServer;

const seedDatabase = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('Seeding in-memory database...');
      await Order.deleteMany();
      await Product.deleteMany();
      await User.deleteMany();

      const createdUsers = await User.insertMany(users);
      const adminUser = createdUsers[0]._id;
      const sampleProducts = products.map((product) => {
        return { ...product, user: adminUser };
      });
      await Product.insertMany(sampleProducts);
      console.log('In-memory database seeded successfully!');
    }
  } catch (error) {
    console.error(`Error seeding database: ${error}`);
  }
};

const connectDB = async () => {
  try {
    console.log('Attempting to connect to primary MongoDB URI...');
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Primary MongoDB Connection Error: ${error.message}`);
    
    if (process.env.NODE_ENV === 'development') {
      console.log('Falling back to MongoDB Memory Server due to connection failure (likely IP Whitelist issue)...');
      try {
        mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();
        const conn = await mongoose.connect(mongoUri);
        console.log(`MongoDB Memory Server Connected: ${conn.connection.host}`);
        await seedDatabase();
      } catch (memoryError) {
        console.error(`Memory Server Error: ${memoryError.message}`);
        process.exit(1);
      }
    } else {
      process.exit(1);
    }
  }
};

export default connectDB;
