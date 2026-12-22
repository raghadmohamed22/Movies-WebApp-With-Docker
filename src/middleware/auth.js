function isLoggedIn(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  return res.redirect("/login");
}

function isAdmin(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.redirect("/login");
  }
  if (req.session.user.role !== "admin") {
    return res.status(403).render("error", {
      status: 403,
      message: "Access denied. Admins only."
    });
  }
  return next();
}

module.exports = { isLoggedIn, isAdmin };
