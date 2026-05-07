CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) DEFAULT 'user' -- 'user' o 'admin'
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER DEFAULT 0,
    tag VARCHAR(50) -- 'Energético', 'Fit', 'Relax'
);

-- Tu cuenta de admin inicial
INSERT INTO users (username, email, password_hash, role) 
VALUES ('Jeanpier Admin', 'jeanpier@nutribox.com', 'admin123', 'admin');