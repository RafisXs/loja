const { pool } = require('../config/database');
const { safeIdentifier } = require('./sqlUtils');

const TABLE = safeIdentifier(process.env.CATEGORIAS_TABLE, 'categorias');
const ID = safeIdentifier(process.env.CATEGORIAS_ID_COLUMN, 'id');
const NOME = safeIdentifier(process.env.CATEGORIAS_NOME_COLUMN, 'nome');
const DESCRICAO = safeIdentifier(process.env.CATEGORIAS_DESCRICAO_COLUMN, 'descricao');

const normalizeCategoria = (row) => {
  if (!row) return null;

  return {
    id: row.id,
    nome: row.nome,
    descricao: row.descricao
  };
};

const findAll = async () => {
  const [rows] = await pool.execute(
    `SELECT ${ID} AS id, ${NOME} AS nome, ${DESCRICAO} AS descricao
     FROM ${TABLE}
     ORDER BY ${ID} DESC`
  );

  return rows.map(normalizeCategoria);
};

const findById = async (id) => {
  const [rows] = await pool.execute(
    `SELECT ${ID} AS id, ${NOME} AS nome, ${DESCRICAO} AS descricao
     FROM ${TABLE}
     WHERE ${ID} = ?
     LIMIT 1`,
    [id]
  );

  return normalizeCategoria(rows[0]);
};

const create = async ({ nome, descricao = '' }) => {
  const [result] = await pool.execute(
    `INSERT INTO ${TABLE} (${NOME}, ${DESCRICAO})
     VALUES (?, ?)`,
    [nome, descricao]
  );

  return findById(result.insertId);
};

const update = async (id, { nome, descricao }) => {
  const fields = [];
  const values = [];

  if (nome !== undefined) {
    fields.push(`${NOME} = ?`);
    values.push(nome);
  }

  if (descricao !== undefined) {
    fields.push(`${DESCRICAO} = ?`);
    values.push(descricao);
  }

  if (fields.length === 0) {
    return findById(id);
  }

  values.push(id);

  await pool.execute(
    `UPDATE ${TABLE}
     SET ${fields.join(', ')}
     WHERE ${ID} = ?`,
    values
  );

  return findById(id);
};

const remove = async (id) => {
  const [result] = await pool.execute(
    `DELETE FROM ${TABLE}
     WHERE ${ID} = ?`,
    [id]
  );

  return result.affectedRows > 0;
};

module.exports = {
  create,
  findAll,
  findById,
  remove,
  update
};
