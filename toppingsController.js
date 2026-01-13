const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const Pizza = require('../models/pizzas.js');
const Toppings = require('../models/Toppings.js');

router.get('/', async (req, res) => {
    try {
        const docs = await Toppings.find();
        res.send(docs);
    } catch (err) {
        res.status(500).send(err);
    }
});

router.get('/:id', async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
        return res.status(400).send('Invalid ID');
    try {
        const docs = await Toppings.findById(req.params.id);
        res.send(docs);
    } catch (err) {
        res.status(500).send(err);
    }
});

router.delete('/:id', async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
        return res.status(400).send('Invalid ID');

    try {
        const docs = await Toppings.findByIdAndDelete(req.params.id);
        res.send(docs);
    } catch (err) {
        res.status(500).send(err);
    }
});

module.exports = router;