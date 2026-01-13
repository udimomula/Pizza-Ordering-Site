const mongoose = require('mongoose');
const toppingsSchema = new mongoose.Schema({
    id: String,
    tname: String,
    price: Number,
    image: String
});

module.exports = mongoose.model('Toppings', toppingsSchema);