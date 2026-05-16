const mysql = require('mysql2/promise');
const { databaseConfig, ensureDatabaseConfig } = require('../config/database');

let pool = null;

const initializePool = async () => {
  try {
    ensureDatabaseConfig();

    const adminConnection = await mysql.createConnection({
      host: databaseConfig.host,
      user: databaseConfig.user,
      password: databaseConfig.password,
      port: databaseConfig.port,
    });

    await adminConnection.query(`CREATE DATABASE IF NOT EXISTS \`${databaseConfig.database}\``);

    await adminConnection.query(`
      CREATE TABLE IF NOT EXISTS \`${databaseConfig.database}\`.schools (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        address VARCHAR(500) NOT NULL,
        latitude FLOAT NOT NULL,
        longitude FLOAT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_location (latitude, longitude)
      )
    `);

    await adminConnection.end();

    pool = mysql.createPool({
      ...databaseConfig,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    console.log('✓ Database initialized and pool created');
    return pool;
  } catch (error) {
    console.error('✗ Failed to initialize database:', error.message);
    process.exit(1);
  }
};

const getPool = () => {
  if (!pool) {
    const error = new Error('Database pool not initialized');
    console.error('[getPool]:', error.message);
    throw error;
  }
  return pool;
};

const testConnection = async () => {
  try {
    const p = getPool();
    const connection = await p.getConnection();
    await connection.ping();
    connection.release();
    console.log('✓ Database connection test successful');
    return true;
  } catch (error) {
    console.error('[testConnection] Connection failed:', error.message);
    return false;
  }
};

module.exports = {
  initializePool,
  getPool,
  testConnection,
};
