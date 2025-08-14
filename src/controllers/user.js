const { insertUser, getUser } = require('../../models/queries/user');

const postUser = ({ body }, res, next) => {
  insertUser(body)
    .then(({ rows, rowCount }) => {
      if (!rowCount) {
        return res.status(400).json({ message: 'User could not be added' });
      }
      const user = rows[0];
      const { password, ...rest } = user;
      res.status(201).json({
        message: 'User added successfully',
        status: '201',
        data: { user: rest },
      });
    })
    .catch((err) => next(err));
};

const userLogin = (req, res) => {
  //const { username, password } = req.body;
  const username = req.body.username.trim();
  const password = req.body.password.trim();
  if (!username || !password) {
    return res
      .status(400)
      .json({ message: 'Username and password are required' });
  }

  getUser(username, password)
    .then((result) => {
      if (result.rowCount === 0) {
        return res
          .status(404)
          .json({ message: 'Username or password is incorrect' });
      }
      res.status(200).json({
        message: 'User exists',
        user: { username },
      });
    })
    .catch((err) => res.status(404).json({ message: err.message }));
};

module.exports = { postUser, userLogin };
