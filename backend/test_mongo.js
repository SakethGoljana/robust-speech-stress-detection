const mongoose = require('mongoose');

// Try with family: 4
mongoose.connect('mongodb+srv://sd:sd@sd.bwm8tqu.mongodb.net/?appName=sd', {
  family: 4,
}).then(() => {
  console.log('Connected with family 4');
  process.exit(0);
}).catch(err => {
  console.error('Failed family 4:', err.message);
  process.exit(1);
});
