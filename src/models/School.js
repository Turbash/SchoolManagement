const { getPool } = require('../db/connection');

class School {
  static async create(schoolData) {
    try {
      const pool = getPool();
      const { name, address, latitude, longitude } = schoolData;

      const query =
        'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';

      const [result] = await pool.execute(query, [
        name,
        address,
        latitude,
        longitude,
      ]);

      return {
        id: result.insertId,
        name,
        address,
        latitude,
        longitude,
      };
    } catch (error) {
      console.error('[School.create] Database error:', error.message);
      throw error;
    }
  }

  static async findAll() {
    try {
      const pool = getPool();
      const query = 'SELECT * FROM schools ORDER BY created_at DESC';

      const [rows] = await pool.execute(query);
      return rows;
    } catch (error) {
      console.error('[School.findAll] Database error:', error.message);
      throw error;
    }
  }

  static async findById(id) {
    try {
      const pool = getPool();
      const query = 'SELECT * FROM schools WHERE id = ?';

      const [rows] = await pool.execute(query, [id]);
      return rows[0] || null;
    } catch (error) {
      console.error('[School.findById] Database error:', error.message);
      throw error;
    }
  }
}

module.exports = School;
