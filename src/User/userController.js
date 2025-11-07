

//import Service layer
const userService = require('./userService')

function saveUser(user, done) {
  //call service saveUser function and pass the parameter
  return userService.saveUser(user, done)
}

function getUserById(user, userId, done) {
  //call service getUserById function and pass the parameter
  return userService.getUserById(user, userId, done)
}

module.exports = { saveUser, getUserById }