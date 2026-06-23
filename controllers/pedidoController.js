const pedidoModel = require('../models/pedidoModel');

exports.remover = async (req, res) => {
  try {
    const removido = await pedidoModel.remove(req.params.id);

    if (!removido) {
      return res.status(404).json({ message: 'Pedido nao encontrado.' });
    }

    res.status(200).json({
      status: 'success',
      message: 'Pedido removido com sucesso.'
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};
