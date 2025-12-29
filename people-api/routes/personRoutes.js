const express = require('express');
const router = express.Router();
const Person = require('../models/Person');

/* GET /person – List all people */
router.get('/', async (req, res) => {
  const people = await Person.find();
  res.render('list', { people });
});

/* GET /person/add – Show form */
router.get('/add', (req, res) => {
  res.render('add');
});

/* POST /person – Create person */
router.post('/', async (req, res) => {
  await Person.create(req.body);
  res.redirect('/person');
});

/* GET /person/edit/:id – Edit form */
router.get('/edit/:id', async (req, res) => {
  const person = await Person.findById(req.params.id);
  res.render('edit', { person });
});

/* POST /person/update/:id – Update person */
router.post('/update/:id', async (req, res) => {
  await Person.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/person');
});

/* GET /person/delete/:id – Delete person */
router.get('/delete/:id', async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.redirect('/person');
});

module.exports = router;
