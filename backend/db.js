import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: 'cap-db',
  user: 'root',
  password: 'cap@1234',
  database: 'capdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});