const express = require('express');
const router = express.Router();
const AssociacaoClube = require('../models/AssociacaoClube');

router.get('/', async (req, res) => {
    try {
        const associacaoClubess = await AssociacaoClube.findAll();
        res.json(associacaoClubess);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const associacaoClubes = await AssociacaoClube.create(req.body);
        res.status(201).json(associacaoClubes);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:associacaoClubesId', async (req, res) => {
    const { associacaoClubesId } = req.params;
    try {
        const [updated] = await AssociacaoClube.update(req.body, {
            where: { associacaoClubesId: associacaoClubesId },
        });

        if (updated) {
            const updatedAssociacaoClubes = await AssociacaoClube.findOne({ where: { associacaoClubeId: associacaoClubeId } });
            res.json(updatedAssociacaoClube);
        } else {
            res.status(404).json({ error: 'Club not found' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:associacaoClubeId', async (req, res) => {
    const { associacaoClubeId } = req.params;
    try {
        const deleted = await AssociacaoClube.destroy({
            where: { associacaoClubeId: associacaoClubeId },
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