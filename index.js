const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'tienda_jeanpier',
    password: 'sensey12345',
    port: 5432,
});

// Ruta para Login
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await pool.query('SELECT * FROM users WHERE email = $1 AND password_hash = $2', [email, password]);
        if (user.rows.length > 0) {
            res.json({ success: true, user: user.rows[0] });
        } else {
            res.status(401).json({ success: false, message: "Credenciales incorrectas" });
        }
    } catch (err) { res.status(500).send(err.message); }
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));

// Ruta para Registrar nuevos usuarios
app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        // Insertamos en la tabla users que creamos en pgAdmin
        const newUser = await pool.query(
            'INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *',
            [username, email, password, 'user'] // Por defecto todos son 'user'
        );
        res.json({ success: true, user: newUser.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ success: false, message: "El correo ya existe o hubo un error" });
    }
});

app.post('/login', async (req, res) => {
    // 1. Recibimos los datos
    const { email, password } = req.body;
    
    console.log(`Intentando conectar a: ${email}`); 

    try {
        // 2. Buscamos en la tabla 'users' (Ojo: password_hash debe coincidir con tu tabla)
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1 AND password_hash = $2',
            [email, password]
        );

        if (result.rows.length > 0) {
            const user = result.rows[0];
            console.log("✅ Usuario encontrado:", user.username);
            
            res.json({ 
                success: true, 
                user: { id: user.id, username: user.username, role: user.role } 
            });
        } else {
            console.log("❌ Email o contraseña no coinciden en la base de datos");
            res.status(401).json({ success: false, message: "Credenciales incorrectas" });
        }
    } catch (err) {
        console.error("error servidor:", err.message);
        res.status(500).json({ success: false, message: "Error en el servidor" });
    }
});