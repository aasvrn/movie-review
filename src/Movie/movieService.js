

//import DAO layer
const movieDAO = require('./movieDAO')

function saveMovie(movie, done) {
  //call DAO saveMovie function and pass the parameter
  return movieDAO.saveMovie(movie, done)
}

function getMovieById(movie, movieId, done) {
  //call DAO getMovieById function and pass the parameter
  return movieDAO.getMovieById(movie, movieId, done)
}

module.exports = { saveMovie, getMovieById }