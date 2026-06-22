const express = require('express');

const router = express.Router();

const statusApi = (req, res) => {
  res.status(200).json({
    versao: process.env.API_VERSION || '2.0.0',
    status: 'online'
  });
};

router.get('/status', statusApi);
router.get('/versao', statusApi);

module.exports = router;
