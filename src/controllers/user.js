<<<<<<< Updated upstream
=======
const { insertUser, getUser } = require("../../models/queries/user");


///200 ---> if done in post 
///201 ---> if done to get data
///400 ---> if the some thing you forget it 
///404 ---> you enter some thing wrong 
const postUser = (req, res) => {

  const username = req.body.username.trim();
   const password = req.body.password.trim();
   const first_name = req.body.first_name.trim();
   const last_name = req.body.last_name.trim();
   const birth_date = req.body.birth_date.trim();

   const birth_date_obj = new Date(birth_date);
   const today = new Date();

   if(isNaN(birth_date_obj.getTime())){
      return res.status(400).json({ message: 'Birth date is invalid' });
   }

   if(birth_date > today){
     return res.status(400).json({ message: 'Birth date cannot be in the future' });
   }
   const formattedDate = birth_date_obj.toLocaleDateString('en-CA'); 

  insertUser(username, password, first_name, last_name, formattedDate)
    .then(result => {
      if (result.rowCount === 0) {
        return res.status(400).json({ message: "User could not be added" });
      }
      res.status(201).json({ message: 'User added successfully' , user:{ username, first_name, last_name, formattedDate }});
    })
    .catch(err => res.status(500).json({ message: err.message }));
};

const userLogin = (req, res) => {
//const { username, password } = req.body;
   const username = req.body.username.trim();
   const password = req.body.password.trim();
    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }

    getUser(username, password)
    .then(result => {
      if (result.rowCount === 0) {
        return res.status(404).json({ message: "Username or password is incorrect" });
      }
      res.status(200).json({
        message: 'User exists',
        user: { username }
      });
    })
    .catch(err => res.status(404).json({ message: err.message }));
};


module.exports = { postUser,  userLogin  };
>>>>>>> Stashed changes
