BEGIN;

DROP TYPE IF EXISTS Content_Types CASCADE;
CREATE TYPE Content_Types AS ENUM ('normal', 'need_clarification');

CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY, 
    username VARCHAR(70) NOT NULL UNIQUE,
    password VARCHAR(50) NOT NULL,
    first_name VARCHAR(30),
    last_name VARCHAR(30),
    birth_date DATE
);

CREATE TABLE IF NOT EXISTS topics (
    id SERIAL PRIMARY KEY, 
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE, 
    title VARCHAR(150) NOT NULL, 
    description TEXT, 
    status BOOLEAN, 
    topic_type Content_Types, 
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), 
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notes(
    id SERIAL PRIMARY KEY, 
    topic_id INTEGER REFERENCES topics(id) ON DELETE CASCADE,
    title VARCHAR(100), 
    description TEXT, 
    context TEXT, 
    status BOOLEAN NOT NULL, 
    note_type Content_Types, 
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), 
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS skills(
    id SERIAL PRIMARY KEY, 
    name VARCHAR(200) NOT NULL 
);

CREATE TABLE IF NOT EXISTS skills_users(
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    skill_id INTEGER REFERENCES skills(id) ON DELETE CASCADE, 
    PRIMARY KEY(user_id, skill_id)
);

COMMIT;