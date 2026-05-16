require('dotenv').config();

const databaseConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: 'school_management',
  port: Number(process.env.DB_PORT) || 3306,
};

const ensureDatabaseConfig = () => {
  const missing = [];

  if (!databaseConfig.host) missing.push('DB_HOST');
  if (!databaseConfig.user) missing.push('DB_USER');
  if (!databaseConfig.password) missing.push('DB_PASSWORD');

  if (missing.length > 0) {
    throw new Error(`Missing required database environment variables: ${missing.join(', ')}`);
  }
};

module.exports = {
  databaseConfig,
  ensureDatabaseConfig,
};