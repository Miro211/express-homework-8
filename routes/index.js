let express = require('express');
const { connectDB, getDb } = require('../db');
const { ObjectId } = require('mongodb');
let router = express.Router();

let db;
connectDB((err) => {
  if (!err) {
    db = getDb()
  }
})

router.get('/', async function (req, res, next) {
  let users = await db.collection('usersDB').find().toArray()
  let count = await db.collection('usersDB').find().count()
  console.log(users);

  res.render('index', { title: 'Users', users, count });
});

router.get('/:id', async function (req, res, next) {
  const { id } = req.params
  let user = await db.collection('usersDB').findOne({ _id: new ObjectId(id) })
  res.render('user', { title: "User Page", user })
})

router.post('/add-user', async (req, res) => {
  const body = req.body
  await db.collection('usersDB').insertOne(body)
  res.redirect('/')
})

router.delete('/:id', async (req,res) => {
  const {id} = req.params
  const response = await db.collection('usersDB').deleteOne({_id : new ObjectId(id)})
  res.json(response)
})

module.exports = router;
