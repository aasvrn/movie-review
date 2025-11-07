


//import require module
const express = require('express')
const axios = require('axios')
const MovieReview = require('./movieReviewModel')
const router = express.Router()

//This Post will save MovieReview in database
router.post('/', async (req, res) => {
  const { userId, movieId } = req.body || {}
  const newMovieReview = new MovieReview({ userId, movieId })

  newMovieReview.save((err, result) => {
    if (err) return res.status(500).json({ error: err.message })
    return res.status(201).json(result)
  })
})

//This get will retreive userid and its movie data
router.get('/:id', (req, res) => {
  const id = req.params.id

  const userUrl = `http://localhost:4000/user/${id}`
  const movieUrl = `http://localhost:5000/movie/${id}`

  Promise.all([axios.get(userUrl), axios.get(movieUrl)])
    .then(([userRes, movieRes]) => {
      const userData = userRes.data || {}
      const movieData = movieRes.data || {}
      return res.json({
        userName: userData.userName,
        MovieName: movieData.movieName,
        MovieDirector: movieData.directorName,
      })
    })
    .catch((err) => {
      return res.status(500).json({ error: err.message })
    })
})

module.exports = router
