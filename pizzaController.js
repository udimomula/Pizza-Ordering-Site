const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const Pizza = require('../models/pizzas.js');

router.get('/', async (req, res) => {
    try {
        const docs = await Pizza.find();
        res.send(docs);
    } catch (err) {
        res.status(500).send(err);
    }
});

router.get('/:id', async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
        return res.status(400).send('Invalid ID');
    try {
        const docs = await Pizza.findById(req.params.id);
        res.send(docs);
    } catch (err) {
        res.status(500).send(err);
    }
});

router.post('/', async (req, res) => {
    const piz = new Pizza({
        name: req.body.name,
        pizzatype: req.body.pizzatype,
        quantity: req.body.quantity,
        price: req.body.price,
        ingredients: req.body.ingredients

    });

    try {
        const docs = await piz.save();
        res.send(docs);
    } catch (err) {
        res.status(500).send(err);
    }
});


router.delete('/:id', async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
        return res.status(400).send('Invalid ID');

    try {
        const docs = await Pizza.findByIdAndDelete(req.params.id);
        res.send(docs);
    } catch (err) {
        res.status(500).send(err);
    }
});

module.exports = router;