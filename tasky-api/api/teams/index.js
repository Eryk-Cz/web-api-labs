import express from 'express';
import Team from './teamModel';

const router = express.Router();

//This function gets the teams of the logged in user
router.get('/', async (req, res) => {
  const teams = await Team.find({ userId: req.user._id });
  res.status(200).json(teams);
});


//Gets one of the logged in users teams
router.get('/:id', async (req, res) => {
    const team = await Team.findOne({ _id: req.params.id, userId: req.user._id});
    if (!team) return res.status(404).json({ code: 404, msg: 'Unable to find Team' });
    res.status(200).json(team);
});

//This function creates a team
router.post('/', async (req, res) => {
  const { name, typeOfTeam, employees } = req.body;
  const team = await Team.create({ name, typeOfTeam, employees, userId: req.user._id });
  res.status(201).json(team);
});

//This deletes the team
router.delete('/:id', async (req, res) => {
  const result = await Team.deleteOne({ _id: req.params.id, userId: req.user._id });
  if (!result.deletedCount) return res.status(404).json({ code: 404, msg: 'Unable to find Team' });
  res.status(204).end();
});

//This updates the team
router.put('/:id', async (req, res) => {
  const { name, typeOfTeam, employees } = req.body;
  const team = await Team.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { name, typeOfTeam, employees },
    { returnDocument: 'after', runValidators: true }
  );
  if (!team) return res.status(404).json({ code: 404, msg: 'Unable to find Team' });
  res.status(200).json(team);
});

export default router;