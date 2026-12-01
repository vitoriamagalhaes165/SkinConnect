import { Router } from 'express';
import { pool } from '../db.js';
import { exigirPerfil } from '../middleware/auth.js';

const r = Router();

r.use(exigirPerfil('admin'));

// Listar clínicas
r.get('/clinicas', async (req, res) => {
  const [clinicas] = await pool.query(
    `SELECT id, nome, responsavel, email, telefone,
     cidade, especialidade, cnpj, status, criado_em
     FROM Clinicas ORDER BY criado_em DESC`
  );

  res.json(clinicas);
});

// Alterar status da clínica
r.patch('/clinicas/:id/status', async (req, res) => {
  const { status } = req.body || {};

  const permitidos = [
    'pendente',
    'aprovada',
    'rejeitada',
    'suspensa'
  ];

  if (!permitidos.includes(status)) {
    return res.status(400).json({
      erro: 'Status inválido.'
    });
  }

  const [resultado] = await pool.query(
    'UPDATE Clinicas SET status = ? WHERE id = ?',
    [status, req.params.id]
  );

  if (!resultado.affectedRows) {
    return res.status(404).json({
      erro: 'Clínica não encontrada.'
    });
  }

  res.json({
    mensagem: 'Status atualizado com sucesso.',
    status
  });
});

export default r;