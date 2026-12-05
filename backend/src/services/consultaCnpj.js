export async function consultarCnpj(cnpj) {
  const resposta = await fetch(
    `https://publica.cnpj.ws/cnpj/${cnpj}`,
    {
      signal: AbortSignal.timeout(10000)
    }
  );

  if (resposta.status === 404) {
    return null;
  }

  if (!resposta.ok) {
    throw new Error(`Erro ao consultar CNPJ: HTTP ${resposta.status}`);
  }

  const dados = await resposta.json();

  return {
    cnpj: dados.estabelecimento.cnpj,
    razaoSocial: dados.razao_social,
    nomeFantasia: dados.estabelecimento.nome_fantasia,
    situacao: dados.estabelecimento.situacao_cadastral,
    ativa: dados.estabelecimento.situacao_cadastral === 'Ativa'
  };
}