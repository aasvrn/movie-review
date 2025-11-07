require('../dbconfig/dbfile')
const User = require('./userModel')

//create async function saveUser to save user in database taking two parameters
//user object and a callback
//return callback 
async function saveUser(userObj, done) {
  try {
    const result = await User.create(userObj)
    return done(null, result)
  } catch (err) {
    return done(err)
  }
}

//create async function getUserById to get userid from database taking three parameters
//user object, userId and a callback
//return callback 
async function getUserById(user, userId, done) {
  try {
    const result = await User.findOne({ userId })
    return done(null, result)
  } catch (err) {
    return done(err)
  }
}

module.exports = {saveUser, getUserById}