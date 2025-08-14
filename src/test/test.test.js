require('env2')('.env');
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
      console.log('response body ', response.body);
      expect(response.status).toBe(201);
      expect(response.body.message).toBe('User added successfully');
      expect(response.body.data.user).toHaveProperty('username', 'testuser');
      expect(response.body.data.user).toHaveProperty('first_name', 'Nada');
      expect(response.body.data.user).toHaveProperty('last_name', 'Salha');
    });
});

test('POST USERNAME , PASSWORD TO LOGIN USER', () => {
  return request(app)
    .post('/getUser')
    .send({ username: 'testuser', password: 'testpass' })
    .expect('Content-Type', /json/)
    .then((response) => {
      console.log('response body ', response.body);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('User exists');
      expect(response.body.data.user).toHaveProperty('username', 'testuser');
    });
});

test('GET ALL NOTES ', () => {
  return request(app)
    .get('/note/notes')
    .expect('Content-Type', /json/)
    .then((response) => {
      console.log('response body ', response.body);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('This is the list of notes');
      expect(response.body.CountNotes).toBe(6);
    });
});

test('POST /NOTES/Topic_Id should create a topic', () => {
  return request(app)
    .post('/note/1')
    .send({
      title: 'Variables',
      description: 'Learn about var',
      context: 'Use let',
      status: true,
      note_type: 'normal',
    })
    .expect('Content-Type', /json/)
    .then((response) => {
      expect(response.status).toBe(201);
      expect(response.body.message).toBe('the Note is added');
      const note = response.body.note[0];

      expect(note).toHaveProperty('title', 'Variables');
      expect(note).toHaveProperty('description', 'Learn about var');
      expect(note).toHaveProperty('context', 'Use let');
      expect(note).toHaveProperty('status', true);
      expect(note).toHaveProperty('note_type', 'normal');
    });
});



test('DElETE /NOTES/NOTEID ', () => {
  return request(app)
    .delete('/note/1')
    .expect('Content-Type', /json/)
    .then((response) => {
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('the Note is deleted');
      const note = response.body.note[0];

      expect(note).toHaveProperty('title', 'Variables & Types');
      expect(note).toHaveProperty('description', 'Learn about var, let, const');
      expect(note).toHaveProperty('context', 'Use let for block scope');
      expect(note).toHaveProperty('status', true);
      expect(note).toHaveProperty('note_type', 'normal');
    });
});


test('EDIT NOTES ---> /NOTES/NOTEID ', () => {
  return request(app)
    .put('/note/2')
    .send({
     topic_id :1,
    title:'Functions',
    description:'Function2',
    context:'Arrow',
    status:true,
    note_type:'need_clarification',
    })
    .expect('Content-Type', /json/)
    .then((response) => {
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('done the note is updated');
      const note = response.body.note[0];

      expect(note).toHaveProperty('title', 'Functions');
     expect(note).toHaveProperty('description', 'Function2');
      expect(note).toHaveProperty('context', 'Arrow');
      expect(note).toHaveProperty('status', true);
      expect(note).toHaveProperty('note_type', 'need_clarification');
    });
});



test('GET ALL NOTES by TOPIC ID ', () => {
  return request(app)
    .get('/note/1')
    .expect('Content-Type', /json/)
    .then((response) => {
      console.log('response body ', response.body);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('This is the List of Notes in this  Topic_Id 1');
      expect(response.body.Count).toBe(2);
    });
});