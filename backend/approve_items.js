const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Item = require('./models/Item');

dotenv.config();

const approveAllItems = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const result = await Item.updateMany({ status: 'pending' }, { status: 'approved' });
    console.log(`Updated ${result.modifiedCount} items to approved status.`);

    process.exit(0);
  } catch (error) {
    console.error('Error approving items:', error);
    process.exit(1);
  }
};

approveAllItems();
