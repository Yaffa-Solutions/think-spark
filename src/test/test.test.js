const request = require('supertest');
const app = require('../../app');


test('POST /User should create a new user', () => {
  return request(app)
    .post('/user')
    .send({
      username: 'testuser',
      password: 'testpass',
      first_name: 'Nada',
      last_name: 'Salha',
      birth_date: '2000-01-01',
    })
    .expect('Content-Type', /json/)
    .then((response) => {
      expect(response.status).toBe(201);
      expect(response.body.message).toBe('User added successfully');
       expect(response.body.user).toHaveProperty('username', 'testuser');
      expect(response.body.user).toHaveProperty('first_name', 'Nada');
      expect(response.body.user).toHaveProperty('last_name', 'Salha');
      expect(response.body.user).toHaveProperty('formattedDate', '2000-01-01');
    });
});


test('POST USERNAME , PASSWORD TO LOGIN USER',()=>{
  return request(app).post('/getUser').send({ username: 'testuser',
      password: 'testpass'}).expect('Content-Type',/json/).then((respon)=>{
        expect(respon.status).toBe(200);
        expect(respon.body.message).toBe('User exists');
       expect(respon.body.user).toHaveProperty('username', 'testuser');

      });
})



