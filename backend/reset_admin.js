import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/college-complaints-v2';

mongoose.connect(uri).then(async () => {
  const users = mongoose.connection.collection('users');
  
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('admin123', salt);

  await users.updateOne(
    { email: 'admin@example.com' },
    { $set: { password: hashedPassword } }
  );
  
  console.log('Password for admin@example.com reset to: admin123');
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
