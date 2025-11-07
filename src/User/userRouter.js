const express = require('express')
const router = express.Router()
const userController = require('./userController')
const user = require('./userModel')

//Post method will post user in database
router.post('/', async (req, res) => {
  const newUser = req.body
  userController.saveUser(newUser, (err, result) => {
    if (err) return res.status(500).json({ error: err.message })
    return res.status(201).json(result)
  })
})

////Get method will get specific  user from database
router.get('/:id', async (req, res) => {
  const userId = req.params.id
  userController.getUserById(user, userId, (err, result) => {
    if (err) return res.status(500).json({ error: err.message })
    if (!result) return res.status(404).json({ message: 'User not found' })
    return res.status(200).json(result)
  })
})

module.exports = router