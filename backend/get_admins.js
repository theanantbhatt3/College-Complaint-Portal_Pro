import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/college-complaints-v2';

mongoose.connect(uri).then(async () => {
  const users = mongoose.connection.collection('users');
  const admins = await users.find({ role: 'admin' }).toArray();
  console.log(JSON.stringify(admins, null, 2));
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
