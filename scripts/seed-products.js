const { MongoClient } = require('mongodb');

const sampleBrands = [
  { name: 'Dell', slug: 'dell', description: 'Leading computer manufacturer', logoUrl: '' },
  { name: 'HP', slug: 'hp', description: 'Hewlett-Packard computers', logoUrl: '' },
  { name: 'Lenovo', slug: 'lenovo', description: 'ThinkPad and IdeaPad', logoUrl: '' },
  { name: 'Apple', slug: 'apple', description: 'MacBook and iMac', logoUrl: '' },
  { name: 'ASUS', slug: 'asus', description: 'ROG Gaming and ZenBook', logoUrl: '' },
];

const sampleCategories = [
  { name: 'Laptops', slug: 'laptops', description: 'Portable computers' },
  { name: 'Desktops', slug: 'desktops', description: 'Desktop computers' },
  { name: 'Components', slug: 'components', description: 'Computer parts' },
  { name: 'Accessories', slug: 'accessories', description: 'Computer accessories' },
];

const sampleProducts = [
  {
    name: 'Dell XPS 13',
    slug: 'dell-xps-13',
    description: 'Premium ultrabook with stunning display',
    price: 1299.99,
    brand: 'Dell',
    category: 'Laptops',
    stock: 15,
    images: ['https://via.placeholder.com/400'],
    specifications: {
      processor: 'Intel Core i7-1165G7',
      ram: '16GB',
      storage: '512GB SSD',
      display: '13.4" FHD+'
    },
    featured: true,
  },
  {
    name: 'HP Pavilion Gaming',
    slug: 'hp-pavilion-gaming',
    description: 'Affordable gaming laptop',
    price: 899.99,
    brand: 'HP',
    category: 'Laptops',
    stock: 20,
    images: ['https://via.placeholder.com/400'],
    specifications: {
      processor: 'AMD Ryzen 5',
      ram: '8GB',
      storage: '256GB SSD',
      display: '15.6" FHD'
    },
    featured: false,
  },
  {
    name: 'Apple MacBook Air M2',
    slug: 'macbook-air-m2',
    description: 'Lightweight and powerful with M2 chip',
    price: 1199.99,
    brand: 'Apple',
    category: 'Laptops',
    stock: 10,
    images: ['https://via.placeholder.com/400'],
    specifications: {
      processor: 'Apple M2',
      ram: '8GB',
      storage: '256GB SSD',
      display: '13.6" Retina'
    },
    featured: true,
  },
];

async function seedDatabase() {
  const client = new MongoClient('mongodb://localhost:27017/computer-repair-shop');
  
  try {
    await client.connect();
    const db = client.db();
    
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await db.collection('brands').deleteMany({});
    await db.collection('categories').deleteMany({});
    await db.collection('products').deleteMany({});
    
    // Insert brands
    console.log('📦 Inserting brands...');
    const brandsResult = await db.collection('brands').insertMany(sampleBrands);
    console.log(`✅ Inserted ${brandsResult.insertedCount} brands`);
    
    // Insert categories
    console.log('📁 Inserting categories...');
    const categoriesResult = await db.collection('categories').insertMany(sampleCategories);
    console.log(`✅ Inserted ${categoriesResult.insertedCount} categories`);
    
    // Insert products
    console.log('🛒 Inserting products...');
    const productsResult = await db.collection('products').insertMany(sampleProducts);
    console.log(`✅ Inserted ${productsResult.insertedCount} products`);
    
    console.log('\n✨ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.close();
  }
}

seedDatabase();
