const jwt = require('jsonwebtoken');
const usuarioModel = require('../models/usuarioModel');

const obterToken = (req) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }

  return null;
};

const obterUsuarioIdExplicito = (req) => {
  return req.headers['x-user-id'] || req.body.usuarioId || req.body.userId || req.query.usuarioId || req.query.userId;
};

exports.verificarTokenComUsuario = async (req, res, next) => {
  try {
    const token = obterToken(req);

    if (!token) {
      return res.status(401).json({ message: 'Acesso negado: token nao informado.' });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const usuarioIdExplicito = obterUsuarioIdExplicito(req);

    if (!usuarioIdExplicito) {
      return res.status(403).json({ message: 'Acesso negado: ID do usuario nao informado na requisicao.' });
    }

    if (String(usuarioIdExplicito) !== String(payload.id)) {
      return res.status(403).json({ message: 'Acesso negado: ID do usuario nao corresponde ao token.' });
    }

    const usuarioAtual = await usuarioModel.findById(payload.id);

    if (!usuarioAtual) {
      return res.status(401).json({ message: 'Usuario vinculado ao token nao encontrado.' });
    }

    req.user = usuarioAtual;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalido ou expirado.' });
  }
};
