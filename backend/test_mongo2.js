const mongoose = require('mongoose');

const uri = 'mongodb://sd:sd@ac-5woxl6p-shard-00-00.bwm8tqu.mongodb.net:27017,ac-5woxl6p-shard-00-01.bwm8tqu.mongodb.net:27017,ac-5woxl6p-shard-00-02.bwm8tqu.mongodb.net:27017/?ssl=true&authSource=admin&retryWrites=true&w=majority&appName=sd';

mongoose.connect(uri, {
}).then(() => {
  console.log('Connected directly');
  process.exit(0);
}).catch(err => {
  console.error('Failed direct:', err.message);
  process.exit(1);
});
