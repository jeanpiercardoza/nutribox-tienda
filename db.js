const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'tienda_jeanpier',
  password: 'TU_CONTRASEÑA_DE_POSTGRES', // La que pusiste al instalar
  port: 5432,
});

// Prueba de conexión
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Error de conexión:', err.stack);
  } else {
    console.log('✅ Conexión exitosa a tienda_jeanpier');
  }
});

module.exports = pool;