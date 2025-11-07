

//import the require Module
const express = require('express')
const router = express.Router()
const movieController = require('./movieController')
const movie = require('./movieModel')

//Post method will post movie in database
router.post('/', async (req, res) => {
  //retreive movie from the req body
  const newMovie = req.body

  //calling SaveMovie on controller layer
  //return result and err
  movieController.saveMovie(newMovie, (err, result) => {
    if (err) return res.status(500).json({ error: err.message })
    return res.status(201).json(result)
  })
})

////Get method will get specific  movie from database
router.get('/:id', async (req, res) => {
  //retreive movieId from the req.params
  const movieId = req.params.id

  //calling getMovieById on controller layer
  //return result and err
  movieController.getMovieById(movie, movieId, (err, result) => {
    if (err) return res.status(500).json({ error: err.message })
    if (!result) return res.status(404).json({ message: 'Movie not found' })
    return res.status(200).json(result)
  })
})

module.exports = router