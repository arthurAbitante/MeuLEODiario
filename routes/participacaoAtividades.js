const express = require('express');
const router = express.Router();
const ParticipacaoAtividade = require('../models/ParticipacaoAtividade');

router.get('/', async (req, res) => {
    try {
        const participacaoAtividades = await ParticipacaoAtividade.findAll();
        res.json(participacaoAtividades);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const participacaoAtividades = await ParticipacaoAtividade.create(req.body);
        res.status(201).json(participacaoAtividades);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:participacaoAtividadesId', async (req, res) => {
    const { participacaoAtividadesId } = req.params;
    try {
        const [updated] = await ParticipacaoAtividade.update(req.body, {
            where: { participacaoAtividadesId: participacaoAtividadesId },
        });

        if (updated) {
            const updatedParticipacaoAtividades = await ParticipacaoAtividade.findOne({ where: { participacaoAtividadeId: participacaoAtividadeId } });
            res.json(updatedParticipacaoAtividade);
        } else {
            res.status(404).json({ error: 'Club not found' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:participacaoAtividadeId', async (req, res) => {
    const { participacaoAtividadeId } = req.params;
    try {
        const deleted = await ParticipacaoAtividade.destroy({
            where: { participacaoAtividadeId: participacaoAtividadeId },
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