const express = require('express');
const MeteorologiaController = require('../controllers/MeteorologiaController');

const router = express.Router();

router.post('/', MeteorologiaController.receberDados);
router.get('/', MeteorologiaController.obterDados);
router.get('/historico', MeteorologiaController.obterHistorico);

module.exports = router;
