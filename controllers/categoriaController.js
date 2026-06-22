const categoriaModel = require('../models/categoriaModel');

const validarNome = (nome) => typeof nome === 'string' && nome.trim().length >= 2;

exports.listar = async (req, res) => {
  try {
    const categorias = await categoriaModel.findAll();

    res.status(200).json({
      status: 'success',
      total: categorias.length,
      informacoes: { categorias }
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};

exports.buscarPorId = async (req, res) => {
  try {
    const categoria = await categoriaModel.findById(req.params.id);

    if (!categoria) {
      return res.status(404).json({ message: 'Categoria nao encontrada.' });
    }

    res.status(200).json({
      status: 'success',
      informacoes: { categoria }
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};

exports.criar = async (req, res) => {
  try {
    const { nome, descricao } = req.body;

    if (!validarNome(nome)) {
      return res.status(400).json({ message: 'O nome da categoria deve ter pelo menos 2 caracteres.' });
    }

    const categoria = await categoriaModel.create({
      nome: nome.trim(),
      descricao: descricao || ''
    });

    res.status(201).json({
      status: 'success',
      informacoes: { categoria }
    });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const categoriaAtual = await categoriaModel.findById(req.params.id);

    if (!categoriaAtual) {
      return res.status(404).json({ message: 'Categoria nao encontrada.' });
    }

    const { nome, descricao } = req.body;

    if (nome !== undefined && !validarNome(nome)) {
      return res.status(400).json({ message: 'O nome da categoria deve ter pelo menos 2 caracteres.' });
    }

    const categoria = await categoriaModel.update(req.params.id, {
      nome: nome !== undefined ? nome.trim() : undefined,
      descricao
    });

    res.status(200).json({
      status: 'success',
      informacoes: { categoria }
    });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.remover = async (req, res) => {
  try {
    const removido = await categoriaModel.remove(req.params.id);

    if (!removido) {
      return res.status(404).json({ message: 'Categoria nao encontrada.' });
    }

    res.status(200).json({
      status: 'success',
      message: 'Categoria removida com sucesso.'
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};
