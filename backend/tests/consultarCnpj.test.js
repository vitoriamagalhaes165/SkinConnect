import test from 'node:test';
import assert from 'node:assert/strict';
import { consultarCnpj } from '../src/services/consultaCnpj.js';

test('CNPJ de empresa ativa', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    status: 200,
    json: async () => ({
      razao_social: 'Clinica de Teste',
      estabelecimento: {
        cnpj: '99999999999962',
        nome_fantasia: 'Clinica Teste',
        situacao_cadastral: 'Ativa'
      }
    })
  }));

  const empresa = await consultarCnpj('99999999999962');
  assert.equal(empresa.ativa, true);
});

test('CNPJ inexistente', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({
    ok: false,
    status: 404
  }));

  const empresa = await consultarCnpj('99999999999962');
  assert.equal(empresa, null);
});

test('CNPJ de empresa inativa', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    status: 200,
    json: async () => ({
      estabelecimento: {
        situacao_cadastral: 'Baixada'
      }
    })
  }));

  const empresa = await consultarCnpj('99999999999962');
  assert.equal(empresa.ativa, false);
});