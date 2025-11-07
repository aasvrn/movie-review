

//import DAO layer
const userDAO = require('./userDAO')

function saveUser(user, done) {
  //call DAO saveUser function and pass the parameter
  return userDAO.saveUser(user, done)
}

function getUserById(user, userId, done) {
  //call DAO getUserById function and pass the parameter
  return userDAO.getUserById(user, userId, done)
}

module.exports = { saveUser, getUserById }