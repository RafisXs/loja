const { pool } = require('../config/database');
const { safeIdentifier } = require('./sqlUtils');

const PEDIDOS_TABLE = safeIdentifier(process.env.PEDIDOS_TABLE, 'pedidos');
const PEDIDOS_ID = safeIdentifier(process.env.PEDIDOS_ID_COLUMN, 'id');
const PRODUTOS_PEDIDOS_TABLE = safeIdentifier(process.env.PRODUTOS_PEDIDOS_TABLE, 'produtos_pedidos');
const PRODUTOS_PEDIDOS_PEDIDO_ID = safeIdentifier(process.env.PRODUTOS_PEDIDOS_PEDIDO_ID_COLUMN, 'pedido_id');

const remove = async (id) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    await connection.execute(
      `DELETE FROM ${PRODUTOS_PEDIDOS_TABLE}
       WHERE ${PRODUTOS_PEDIDOS_PEDIDO_ID} = ?`,
      [id]
    );

    const [result] = await connection.execute(
      `DELETE FROM ${PEDIDOS_TABLE}
       WHERE ${PEDIDOS_ID} = ?`,
      [id]
    );

    await connection.commit();
    return result.affectedRows > 0;
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
};

module.exports = {
  remove
};
