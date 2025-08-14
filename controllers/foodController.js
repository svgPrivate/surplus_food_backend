const Food = require('../models/Food');
const sendNotification = require('../utils/sendNotification');

exports.addFood = async (req, res) => {
  const { title, type, quantity, freshnessStatus, location, expiryTime } = req.body;

  try {
    const newFood = new Food({
      title,
      type,
      quantity,
      freshnessStatus,
      location,
      expiryTime,
      listedBy: req.user.id,
    });

    const food = await newFood.save();

    sendNotification('New food listed', `A new food item has been listed: ${food.title}`);

    res.json(food);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getFood = async (req, res) => {
  try {
    const foods = await Food.find({ expiryTime: { $gt: new Date() } });
    res.json(foods);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.claimFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({ msg: 'Food not found' });
    }

    food.claimedBy.push(req.user.id);

    await food.save();

    res.json(food);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
