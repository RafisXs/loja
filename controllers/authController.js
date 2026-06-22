const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usuarioModel = require('../models/usuarioModel');

const gerarToken = (id) => {
  return jwt.sign({ id: String(id) }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

const validarSenha = async (senhaInformada, senhaArmazenada) => {
  if (!senhaArmazenada) return false;

  if (
    senhaArmazenada.startsWith('$2a$') ||
    senhaArmazenada.startsWith('$2b$') ||
    senhaArmazenada.startsWith('$2y$')
  ) {
    return bcrypt.compare(senhaInformada, senhaArmazenada);
  }

  return senhaInformada === senhaArmazenada;
};

exports.cadastro = async (req, res) => {
  try {
    const { username, email, password, bio } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Informe username, email e password.' });
    }

    const senhaCriptografada = await bcrypt.hash(password, 10);
    const usuario = await usuarioModel.create({
      username,
      email,
      password: senhaCriptografada,
      bio
    });

    res.status(201).json({
      status: 'success',
      token: gerarToken(usuario.id),
      informacoes: { usuario }
    });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Por favor, informe e-mail e senha.' });
    }

    const usuarioEncontrado = await usuarioModel.findByEmailWithPassword(email);
    const senhaValida = usuarioEncontrado && await validarSenha(password, usuarioEncontrado.password);

    if (!usuarioEncontrado || !senhaValida) {
      return res.status(401).json({ message: 'E-mail ou senha incorretos.' });
    }

    const usuario = {
      id: usuarioEncontrado.id,
      username: usuarioEncontrado.username,
      email: usuarioEncontrado.email,
      bio: usuarioEncontrado.bio
    };

    res.status(200).json({
      status: 'success',
      token: gerarToken(usuario.id),
      informacoes: { usuario }
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};

exports.listarUsuarios = async (req, res) => {
  try {
    const usuarios = await usuarioModel.findAll();

    res.status(200).json({
      status: 'success',
      total: usuarios.length,
      informacoes: { usuarios }
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};
