const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const { isLoggedIn, isAdmin } = require('../middleware/auth');

router.get('/', isLoggedIn, movieController.index);
router.get('/stats', isLoggedIn, movieController.stats);

router.get('/add', isLoggedIn, isAdmin, movieController.showAdd);
router.post('/add', isLoggedIn, isAdmin, movieController.create);

router.get('/edit/:id', isLoggedIn, isAdmin, movieController.showEdit);
router.put('/edit/:id', isLoggedIn, isAdmin, movieController.update);

router.delete('/delete/:id', isLoggedIn, isAdmin, movieController.remove);

module.exports = router;
