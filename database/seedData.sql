BEGIN;

INSERT INTO users(username, password, first_name, last_name, birth_date)
VALUES
('nada', 'pass123', 'Nada', 'Mohammed', '2004-03-17'),
('aysha', 'pass123', 'Aysha', 'Issa', '2004-02-02');

-- =======================
-- Topics
-- =======================
INSERT INTO topics(user_id, title, description, status, topic_type)
VALUES
(1, 'JavaScript Basics', 'Introduction to JS concepts and syntax', TRUE, 'normal'),
(1, 'Node.js Async', 'Asynchronous programming in Node.js', TRUE, 'need_clarification'),
(2, 'PostgreSQL Queries', 'Advanced SELECT, JOINs and transactions', TRUE, 'normal'),
(2, 'Data Structures', 'Arrays, Linked Lists, Trees', FALSE, 'normal');

-- =======================
-- Notes
-- =======================
INSERT INTO notes(topic_id, title, description, context, status, note_type)
VALUES
(1, 'Variables & Types', 'Learn about var, let, const', 'Use let for block scope', TRUE, 'normal'),
(1, 'Functions', 'Function declarations and expressions', 'Arrow functions vs regular functions', TRUE, 'need_clarification'),
(2, 'Callbacks', 'Understanding callbacks', 'Callback hell example', TRUE, 'normal'),
(2, 'Promises', 'Using Promises in Node.js', 'Promise chaining', TRUE, 'normal'),
(3, 'JOINs', 'INNER, LEFT, RIGHT JOIN', 'Use table aliases for clarity', TRUE, 'normal'),
(4, 'Trees', 'Binary Trees explained', 'Traversal: pre/in/post-order', FALSE, 'normal');

COMMIT;