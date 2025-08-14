const trimmer = (req, res, next) => {
  if (!req.body || req.body == {}) {
    return next();
  }
  const { body } = req;
  for (const key in body) {
    if (typeof body[key] === 'string') {
      body[key] = body[key].trim();
    }
  }
  next();
};

module.exports = { trimmer };
