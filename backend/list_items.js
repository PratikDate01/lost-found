const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Item = require('./models/Item');

dotenv.config();

const listItems = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const items = await Item.find({});
    console.log(`Found ${items.length} items:`);
    items.forEach(it => {
      console.log(`- ${it.name} (${it.type}) [Status: ${it.status}]`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error listing items:', error);
    process.exit(1);
  }
};

listItems();
