const validateDate = (req, res, next) => {
  const { birth_date } = req.body.birth_date;
  if (!birth_date) {
    return next();
  }
  const birth_date_obj = new Date(birth_date);
  const today = new Date();

  if (isNaN(birth_date_obj.getTime())) {
    return res.status(400).json({ message: 'Birth date is invalid' });
  }

  if (birth_date > today) {
    return res
      .status(400)
      .json({ message: 'Birth date cannot be in the future' });
  }
  req.body.birth_date = birth_date_obj.toLocaleDateString('en-CA');
  return next()
};

module.exports = {validateDate}