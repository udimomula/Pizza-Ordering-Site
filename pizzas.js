const mongoose = require('mongoose');
const ingredientSchema = new mongoose.Schema({
    id: String,
    iname: String
});

const toppingSchema = new mongoose.Schema({
    id: String,
    tname: String,
    price: Number
});

const PizzaSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    pizzatype: { type: String, enum: ["veg", "nonveg"], required: true },
    price: { type: Number, required: true },
    image: { type: String },
    description: { type: String },
    ingredients: { ingredientSchema },
    topping: { toppingSchema }
});

module.exports = mongoose.model('Pizza', PizzaSchema);