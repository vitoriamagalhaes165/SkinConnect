import { useEffect, useState } from 'react';
import { api } from '../../api.js';

export default function PainelAdmin() {
  const [clinicas, setClinicas] = useState([]);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);

  async function carregar() {
    try {
      setErro('');
      const dados = await api.get('/admin/clinicas');
      setClinicas(dados);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function alterarStatus(id, status) {
    if (!window.confirm('Deseja alterar o status desta clínica?')) {
      return;
    }

    try {
      setErro('');
      setAtualizando(true);

      await api.patch(`/admin/clinicas/${id}/status`, {
        status
      });

      await carregar();
    } catch (err) {
      setErro(err.message);
    } finally {
      setAtualizando(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Painel administrativo
        </h1>

        <p className="text-gray-500 mt-2">
          Gerencie os cadastros das clínicas do SkinConnect.
        </p>
      </div>

      {erro && (
        <p className="bg-red-100 text-red-700 p-4 rounded-xl">
          {erro}
        </p>
      )}

      {carregando && <p>Carregando clínicas...</p>}

      {!carregando && !erro && clinicas.length === 0 && (
        <p>Nenhuma clínica cadastrada.</p>
      )}

      {clinicas.map((clinica) => (
        <div
          key={clinica.id}
          className="bg-white border rounded-2xl p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold">
            {clinica.nome}
          </h2>

          <div className="space-y-1 mt-3 text-sm">
            <p><strong>Responsável:</strong> {clinica.responsavel}</p>
            <p><strong>E-mail:</strong> {clinica.email}</p>
            <p><strong>Telefone:</strong> {clinica.telefone}</p>
            <p><strong>Cidade:</strong> {clinica.cidade}</p>
            <p><strong>Especialidade:</strong> {clinica.especialidade}</p>
            <p><strong>CNPJ:</strong> {clinica.cnpj}</p>
            <p><strong>Status:</strong> {clinica.status}</p>
          </div>

          <div className="flex flex-wrap gap-3 mt-5">
            <button
              disabled={atualizando || clinica.status === 'aprovada'}
              onClick={() => alterarStatus(clinica.id, 'aprovada')}
              className="bg-green-600 text-white px-4 py-2 rounded-xl disabled:opacity-50"
            >
              Aprovar
            </button>

            <button
              disabled={atualizando || clinica.status === 'rejeitada'}
              onClick={() => alterarStatus(clinica.id, 'rejeitada')}
              className="bg-red-600 text-white px-4 py-2 rounded-xl disabled:opacity-50"
            >
              Rejeitar
            </button>

            <button
              disabled={atualizando || clinica.status === 'pendente'}
              onClick={() => alterarStatus(clinica.id, 'pendente')}
              className="bg-yellow-500 text-white px-4 py-2 rounded-xl disabled:opacity-50"
            >
              Deixar pendente
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}