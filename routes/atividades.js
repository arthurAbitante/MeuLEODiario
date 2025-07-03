const express = require('express');
const router = express.Router();
const Atividade = require('../models/Atividade');

router.get('/', async (req, res) => {
    try {
        const atividades = await Atividade.findAll();
        res.json(atividades);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const atividades = await Atividade.create(req.body);
        res.status(201).json(atividades);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:atividadesId', async (req, res) => {
    const { atividadesId } = req.params;
    try {
        const [updated] = await Atividade.update(req.body, {
            where: { atividadesId: atividadesId },
        });

        if (updated) {
            const updatedAtividades = await Atividade.findOne({ where: { atividadeId: atividadeId } });
            res.json(updatedAtividade);
        } else {
            res.status(404).json({ error: 'Club not found' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:atividadeId', async (req, res) => {
    const { atividadeId } = req.params;
    try {
        const deleted = await Atividade.destroy({
            where: { atividadeId: atividadeId },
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