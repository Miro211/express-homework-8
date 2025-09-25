let express = require('express');
const { connectDB, getDb } = require('../db');
const { ObjectId } = require('mongodb');
const path = require("path")
const multer = require('multer')
let router = express.Router();

let db;
connectDB((err) => {
  if (!err) {
    db = getDb()
  }
})
function isValidObjectId(id) {
  return ObjectId.isValid(id);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(process.cwd(), "public", "uploads"))
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const upload = multer({ storage: storage })

router.get('/', async function (req, res, next) {
  let users = await db.collection('usersDB').find().toArray()
  let count = await db.collection('usersDB').find().count()
  console.log(users);

  res.render('index', { title: 'Users', users, count });
});

router.get('/:id', async function (req, res, next) {
  const { id } = req.params
  if (!isValidObjectId(id)) return res.status(400).send('Invalid ID');
  let user = await db.collection('usersDB').findOne({ _id: new ObjectId(id) })
  res.render('user', { title: "User Page", user })
})

router.post('/add-user', async (req, res) => {
  const body = req.body
  await db.collection('usersDB').insertOne(body)
  res.redirect('/')
})

router.delete('/:id', async (req, res) => {
  const { id } = req.params
  const response = await db.collection('usersDB').deleteOne({ _id: new ObjectId(id) })
  res.json(response)
})
router.post("/user/:id/photo", upload.single("avatar"), async (req, res) => {
  try {
    const { id } = req.params
    const photoPath = "/uploads/" + req.file.filename
    await db.collection("usersDB").updateOne(
      {_id : new ObjectId(id)},
      {$set: {photo : photoPath}}
    )
    res.redirect(`/users/user${id}`)
  } catch (error) {
    console.log(error);
    return res.status(500).send("Upload Failed")
  }
})
module.exports = router;