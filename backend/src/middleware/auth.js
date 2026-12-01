import 'dotenv/config';
import jwt from 'jsonwebtoken';
import { pool } from '../db.js';

if (!process.env.JWT_SECRET) {
  console.error('Defina JWT_SECRET no arquivo .env');
  process.exit(1);
}

export const assinarToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || '8h' });

export const exigirPerfil = (perfil) => async (req, res, next) => {
  const cab = req.headers.authorization || '';
  const token = cab.startsWith('Bearer ') ? cab.slice(7) : null;

  if (!token)
    return res.status(401).json({ erro: 'Faça login para continuar.' });

  let dados;

  try {
    dados = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({
      erro: 'Sessão expirada. Entre novamente.'
    });
  }

  if (dados.perfil !== perfil)
    return res.status(403).json({
      erro: 'Acesso não permitido para este perfil.'
    });

  if (perfil === 'clinica') {
    try {
      const [[c]] = await pool.query(
        'SELECT status FROM Clinicas WHERE id = ?',
        [dados.id]
      );

      if (!c || c.status !== 'aprovada')
        return res.status(403).json({
          erro: 'Sua clínica não possui autorização de acesso.'
        });
    } catch {
      return res.status(500).json({
        erro: 'Erro ao verificar a autorização da clínica.'
      });
    }
  }

  req.usuario = dados;
  next();
};