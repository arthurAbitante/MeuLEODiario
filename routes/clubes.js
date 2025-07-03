const express = require('express');
const router = express.Router();
const Clube = require('../models/Clube');

router.get('/', async (req, res) => {
    try {
        const clubes = await CLube.findAll();
        res.json(clubes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const clube = await Clube.create(req.body);
        res.status(201).json(clube);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:clubeId', async (req, res) => {
    const { clubeId } = req.params;
    try {
        const [updated] = await Clube.update(req.body, {
            where: { clubeId: clubeId },
        });

        if (updated) {
            const updatedClube = await Clube.findOne({ where: { clubeId: clubeId } });
            res.json(updatedClube);
        } else {
            res.status(404).json({ error: 'Club not found' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:clubeId', async (req, res) => {
    const { clubeId } = req.params;
    try {
        const deleted = await Clube.destroy({
            where: { clubeId: clubeId },
        });

        if (deleted) {
            res.json({ message: 'Club deleted successfully' });
        } else {
            res.status(404).json({ error: 'Club not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;