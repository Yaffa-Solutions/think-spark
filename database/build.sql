BEGIN;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS topic CASCADE;
DROP TABLE IF EXISTS notes CASCADE;
DROP TABLE IF EXISTS skills_users CASCADE;
DROP TABLE IF EXISTS skills CASCADE;

CREATE TYPE Topic_Types AS ENUM ('concept','question','example','definition','tip','exercise','summary');

CREATE TABLE users(
    id SERIAL PRIMARY KEY, 
    username VARCHAR(70) NOT NULL UNIQUE,
    password VARCHAR(50) NOT NULL,
    first_name VARCHAR(30),
    last_name VARCHAR(30),
    birth_date DATE
);

CREATE TABLE topic (
    id SERIAL PRIMARY KEY, 
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE, 
    title VARCHAR(150) NOT NULL, 
    description TEXT, 
    status BOOLEAN, 
    topicType Topic_Types, 
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), 
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE notes(
    id SERIAL PRIMARY KEY, 
    topic_id INTEGER REFERENCES topic(id) ON DELETE CASCADE,
    title VARCHAR(100), 
    description TEXT, 
    context TEXT, 
    status BOOLEAN NOT NULL, 
    noteType Topic_Types, 
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), 
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE skills(
    id SERIAL PRIMARY KEY, 
    name VARCHAR(200) NOT NULL 
);

CREATE TABLE skills_users(
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    skill_id INTEGER REFERENCES skills(id) ON DELETE CASCADE, 
    PRIMARY KEY(user_id, skill_id)
);

COMMIT;
