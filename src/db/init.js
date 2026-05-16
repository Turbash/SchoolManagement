const mysql = require('mysql2/promise');
const { databaseConfig, ensureDatabaseConfig } = require('../config/database');

const bootstrapDatabase = async () => {
  ensureDatabaseConfig();

  let connection;

  try {
    connection = await mysql.createConnection({
      host: databaseConfig.host,
      user: databaseConfig.user,
      password: databaseConfig.password,
      port: databaseConfig.port,
      multipleStatements: true,
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${databaseConfig.database}\``);
    await connection.query(`USE \`${databaseConfig.database}\``);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS schools (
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
    console.log('✓ Database and schools table are ready');
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

bootstrapDatabase().catch((error) => {
  console.error('✗ Database bootstrap failed:', error.message);
  process.exit(1);
});