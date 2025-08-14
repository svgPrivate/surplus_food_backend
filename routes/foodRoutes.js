const express = require('express');
const router = express.Router();
const { addFood, getFood, claimFood } = require('../controllers/foodController');
const auth = require('../middleware/auth');

router.post('/addfood', auth, addFood);
router.get('/getfood', getFood);
router.post('/:id/claim', auth, claimFood);

module.exports = router;
