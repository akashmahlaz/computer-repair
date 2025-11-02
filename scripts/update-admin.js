const { MongoClient } = require('mongodb');

async function updateUserToAdmin() {
  const client = new MongoClient('mongodb://localhost:27017/computer-repair-shop');
  
  try {
    await client.connect();
    const db = client.db();
    
    const result = await db.collection('user').updateOne(
      { email: 'akashdalla406@gmail.com' },
      { $set: { role: 'admin' } }
    );
    
    console.log('✅ User role updated to admin');
    console.log('Modified count:', result.modifiedCount);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await client.close();
  }
}

updateUserToAdmin();
