const mongoose = require('mongoose');

const uri = '';

mongoose.connect(uri, {
}).then(() => {
  console.log('Connected directly');
  process.exit(0);
}).catch(err => {
  console.error('Failed direct:', err.message);
  process.exit(1);
});
