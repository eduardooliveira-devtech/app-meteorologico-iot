const express = require('express');
const ClimaExternoController = require('../controllers/ClimaExternoController');

const router = express.Router();

router.get('/', ClimaExternoController.obterClima);
router.get('/historico', ClimaExternoController.obterHistorico);

module.exports = router;
