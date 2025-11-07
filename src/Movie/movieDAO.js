require('../dbconfig/dbfile')
const Movie = require('./movieModel')

//create async function saveMovie to save movie in database taking two parameters
//movie object and a callback
//return callback 
async function saveMovie(movieObj, done) {
  try {
    const result = await Movie.create(movieObj)
    return done(null, result)
  } catch (err) {
    return done(err)
  }
}

//create async function getMovieById to get movieId from database taking three parameters
//movie object, movieId and a callback
//return callback 
async function getMovieById(movie, movieId, done) {
  try {
    const result = await Movie.findOne({ movieId })
    return done(null, result)
  } catch (err) {
    return done(err)
  }
}

module.exports = { saveMovie, getMovieById }