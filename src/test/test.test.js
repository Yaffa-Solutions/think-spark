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

describe('CRUD Topic Tests', () => {
  test('should create a normal topic', () => {
    return request(app)
      .post('/api/topics')
      .send({
        user_id: 1,
        title: 'Normal Topic',
        description: 'Normal description',
        status: true,
        topic_type: 'normal',
      })
      .expect(201)
      .then((res) => {
        expect(res.body).toHaveProperty('title', 'Normal Topic');
      });
  });

  test('should create a topic with need_clarification (calls AI API)', () => {
    return request(app)
      .post('/api/topics')
      .send({
        user_id: 1,
        title: 'AI Topic',
        description: 'Fallback description',
        status: true,
        topic_type: 'need_clarification',
      })
      .expect(201)
      .then((res) => {
        expect(res.body).toHaveProperty('title', 'AI Topic');
        expect(res.body).toHaveProperty('description');
      });
  });

  test('should get topics by user id', () => {
    return db('topics')
      .insert({
        user_id: 1,
        title: 'Topic for get',
        description: 'desc',
        status: true,
        topic_type: 'normal',
      })
      .returning('id')
      .then(() => {
        return request(app)
          .get('/api/topics/user/1')
          .expect(200)
          .then((res) => {
            expect(res.body.length).toBeGreaterThan(0);
          });
      });
  });

  test('should update a topic', () => {
    return db('topics')
      .insert({
        user_id: 1,
        title: 'Old Topic',
        description: 'Old desc',
        status: true,
        topic_type: 'normal',
      })
      .returning('id')
      .then(([id]) => {
        return request(app)
          .put(`/api/topics/${id}`)
          .send({
            title: 'Updated Topic',
            description: 'Updated desc',
            status: false,
            topic_type: 'normal',
          })
          .expect(200)
          .then((res) => {
            expect(res.body).toHaveProperty('title', 'Updated Topic');
          });
      });
  });

  test('should delete a topic', () => {
    return db('topics')
      .insert({
        user_id: 1,
        title: 'Topic to delete',
        description: 'desc',
        status: true,
        topic_type: 'normal',
      })
      .returning('id')
      .then(([id]) => {
        return request(app)
          .delete(`/api/topics/${id}`)
          .expect(200)
          .then((res) => {
            expect(res.body).toHaveProperty('message', 'Deleted successfully');
          });
      });
  });
});

