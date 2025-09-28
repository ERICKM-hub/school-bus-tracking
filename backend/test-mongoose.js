console.log('Testing mongoose...');
try {
  const mongoose = require('mongoose');
  console.log('Mongoose loaded successfully!');
} catch(e) {
  console.log('Error loading mongoose:', e.message);
}
