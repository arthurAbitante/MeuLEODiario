const express = require('express');
const router = express.Router();
const Participacao = require('../models/Participacao');

router.get('/', async (req, res) => {
    try {
        const participacaos = await Participacao.findAll();
        res.json(participacaos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const participacaos = await Participacao.create(req.body);
        res.status(201).json(participacaos);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:participacaosId', async (req, res) => {
    const { participacaosId } = req.params;
    try {
        const [updated] = await Participacao.update(req.body, {
            where: { participacaosId: participacaosId },
        });

        if (updated) {
            const updatedParticipacaos = await Participacao.findOne({ where: { participacaoId: participacaoId } });
            res.json(updatedParticipacao);
        } else {
            res.status(404).json({ error: 'Club not found' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:participacaoId', async (req, res) => {
    const { participacaoId } = req.params;
    try {
        const deleted = await Participacao.destroy({
            where: { participacaoId: participacaoId },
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