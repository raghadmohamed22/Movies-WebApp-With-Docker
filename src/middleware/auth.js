function isLoggedIn(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.redirect('/login');
  }
  next();
}

function isAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    return res.status(403).render('error', {
      status: 403,
      message: 'Forbidden: Admins only.',
      user: req.session.user || null
    });
  }
  next();
}

module.exports = { isLoggedIn, isAdmin };
