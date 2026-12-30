import express from 'express';
import Team from './teamModel';

const router = express.Router();

//This function gets the teams of the logged in user
router.get('/', async (req, res) => {
  const teams = await Team.find({ userId: req.user._id });
  res.status(200).json(teams);
});

export default router;