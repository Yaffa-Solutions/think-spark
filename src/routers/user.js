
const router = require('./index');
const postUser = require('../controllers/user')

router.get('/users',(req, res)=>{

});


router.post('/user',postUser);
