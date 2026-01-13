const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/PizzaDB')
    .then(() => console.log('MongoDB connection succeeded'))
    .catch(err => console.log('Error in DB connection:', err));

module.exports = mongoose;