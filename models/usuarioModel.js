const { pool } = require('../config/database');
const { safeIdentifier } = require('./sqlUtils');

const TABLE = safeIdentifier(process.env.USUARIOS_TABLE, 'usuarios');
const ID = safeIdentifier(process.env.USUARIOS_ID_COLUMN, 'id');
const USERNAME = safeIdentifier(process.env.USUARIOS_USERNAME_COLUMN, 'username');
const EMAIL = safeIdentifier(process.env.USUARIOS_EMAIL_COLUMN, 'email');
const PASSWORD = safeIdentifier(process.env.USUARIOS_PASSWORD_COLUMN, 'password');
const BIO = safeIdentifier(process.env.USUARIOS_BIO_COLUMN, 'bio');

const normalizeUsuario = (row) => {
  if (!row) return null;

  return {
    id: row.id,
    username: row.username,
    email: row.email,
    bio: row.bio
  };
};

const findByEmailWithPassword = async (email) => {
  const [rows] = await pool.execute(
    `SELECT ${ID} AS id, ${USERNAME} AS username, ${EMAIL} AS email, ${PASSWORD} AS password, ${BIO} AS bio
     FROM ${TABLE}
     WHERE ${EMAIL} = ?
     LIMIT 1`,
    [email]
  );

  return rows[0] || null;
};

const findById = async (id) => {
  const [rows] = await pool.execute(
    `SELECT ${ID} AS id, ${USERNAME} AS username, ${EMAIL} AS email, ${BIO} AS bio
     FROM ${TABLE}
     WHERE ${ID} = ?
     LIMIT 1`,
    [id]
  );

  return normalizeUsuario(rows[0]);
};

const create = async ({ username, email, password, bio = '' }) => {
  const [result] = await pool.execute(
    `INSERT INTO ${TABLE} (${USERNAME}, ${EMAIL}, ${PASSWORD}, ${BIO})
     VALUES (?, ?, ?, ?)`,
    [username, email, password, bio]
  );

  return findById(result.insertId);
};

const findAll = async () => {
  const [rows] = await pool.execute(
    `SELECT ${ID} AS id, ${USERNAME} AS username, ${EMAIL} AS email, ${BIO} AS bio
     FROM ${TABLE}
     ORDER BY ${ID} DESC`
  );

  return rows.map(normalizeUsuario);
};

module.exports = {
  create,
  findAll,
  findByEmailWithPassword,
  findById
};
