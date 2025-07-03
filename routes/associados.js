const express = require('express');
const router = express.Router();
const Associado = require('../models/Associado');

router.get('/', async (req, res) => {
    try {
        const associados = await Associado.findAll();
        res.json(associados);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const associado = await Associado.create(req.body);
        res.status(201).json(associado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:associadoId', async (req, res) => {
    const { associadoId } = req.params;
    try {
        const [updated] = await Associado.update(req.body, {
            where: { associadoId: associadoId },
        });

        if (updated) {
            const updatedAssociado = await Associado.findOne({ where: { associadoId: associadoId } });
            res.json(updatedAssociado);
        } else {
            res.status(404).json({ error: 'Club not found' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:associadoId', async (req, res) => {
    const { associadoId } = req.params;
    try {
        const deleted = await Associado.destroy({
            where: { associadoId: associadoId },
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