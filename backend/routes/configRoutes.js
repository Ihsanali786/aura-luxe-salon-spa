const express = require('express');
const router = express.Router();
const { getConfig, updateConfig, getPresetsList } = require('../controllers/configController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getConfig);
router.get('/presets', getPresetsList);
router.put('/', protect, adminOnly, updateConfig);

module.exports = router;
