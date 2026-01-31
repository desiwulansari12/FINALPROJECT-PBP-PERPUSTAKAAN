const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/public-api', async (req, res) => {
  try {
    const response = await axios.get('https://catfact.ninja/fact');
    res.json({
      sumber: 'API Publik',
      data: response.data
    });
  } catch (error) {
    res.status(500).json({
      message: 'Gagal ambil data API publik',
      error: error.message
    });
  }
});

module.exports = router;
