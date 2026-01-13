const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');

require('./db');

const pizzaController = require('./controllers/pizzaController');
const toppingsController = require('./controllers/toppingsController');

app.use(bodyParser.json());
app.use(cors());

app.use('/api/pizzas', pizzaController);
app.use('/api/toppings', toppingsController);

app.listen(3000, () => console.log('Server is running on 3000'));