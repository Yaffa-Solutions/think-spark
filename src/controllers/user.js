const { insertUser, getUser } = require('../../models/queries/user');

const postUser = ({ body }, res, next) => {
  insertUser(body)
    .then(({ rows, rowCount }) => {
      if (!rowCount) {
         throw new Error( res.status(400).json({ message: 'User could not be added' }));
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

const userLogin = ({body}, res , next) => {

  getUser(body)
    .then(({rows,rowCount}) => {
      if (!rowCount) {
         throw new Error( res.status(404).json({ message: 'Username or password is incorrect' , status:404 , success:false } ));
      }

      const user=rows[0];
      const {password , ...rest}=user;
      res.status(200).json({
        message: 'User exists',
        data: {user:rest},
      });
    })
    .catch((err) => next(err));
};

module.exports = { postUser, userLogin };
