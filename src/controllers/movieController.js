const Movie = require('../models/Movie');

exports.index = async (req, res) => {
  const movies = await Movie.find().sort({ createdAt: -1 });
  res.render('index', { movies });
};

exports.stats = async (req, res) => {
  const stats = await Movie.aggregate([
    {
      $group: {
        _id: '$genre',
        count: { $sum: 1 },
        avgRating: { $avg: '$rating' }
      }
    },
    { $sort: { count: -1 } }
  ]);
  res.render('stats', { stats });
};

exports.showAdd = (req, res) => {
  res.render('add', { error: null });
};

exports.create = async (req, res) => {
  try {
    const { title, genre, year, rating } = req.body;
    await Movie.create({
      title,
      genre,
      year: year ? Number(year) : undefined,
      rating: rating !== '' ? Number(rating) : undefined
    });
    res.redirect('/');
  } catch (err) {
    res.render('add', { error: 'Failed to add movie.' });
  }
};

exports.showEdit = async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  if (!movie) {
    return res.status(404).render('error', { status: 404, message: 'Movie not found.' });
  }
  res.render('edit', { movie, error: null });
};

exports.update = async (req, res) => {
  try {
    const { title, genre, year, rating } = req.body;
    await Movie.findByIdAndUpdate(
      req.params.id,
      {
        title,
        genre,
        year: year ? Number(year) : undefined,
        rating: rating !== '' ? Number(rating) : undefined
      },
      { runValidators: true }
    );
    res.redirect('/');
  } catch (err) {
    res.status(400).render('error', { status: 400, message: 'Failed to update movie.' });
  }
};

exports.remove = async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.redirect('/');
};
