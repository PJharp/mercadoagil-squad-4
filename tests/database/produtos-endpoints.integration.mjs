import 'dotenv/config';
import assert from 'node:assert/strict';
import { before, after, test } from 'node:test';
import express from 'express';

import { sequelize } from '../../src/config/db.js';
import { Produto } from '../../src/models/sequelize/index.js';
import produtosRouter from '../../src/routes/produtos.routes.js';
import { erroGlobal } from '../../src/middlewares/erros.js';

let servidor;
let baseURL;
let produtoExistente;
let produtoInexistente;

before(async () => {
  // Proteção do ambiente de testes
  const url = new URL(process.env.DATABASE_URL);

  assert.equal(process.env.DB_LOCAL, 'pglite');
  assert.equal(url.hostname, '127.0.0.1');
  assert.equal(url.port, '5544');
  assert.equal(url.pathname, '/postgres');
  assert.equal(url.search, '');

  assert.equal(sequelize.config.host, '127.0.0.1');
  assert.equal(Number(sequelize.config.port), 5544);
  assert.equal(sequelize.config.database, 'postgres');
  assert.equal(sequelize.options.replication, false);

  const [[banco]] = await sequelize.query(
    'SELECT version() AS versao',
  );

  assert.match(banco.versao, /\(PGlite [^)]+\)/);

  // Buscar um produto ativo cadastrado pelos seeders
  produtoExistente = await Produto.findOne({
    where: { ativo: true },
  });

  assert.ok(
    produtoExistente,
    'Execute os seeders antes dos testes.',
  );

  produtoInexistente = 999999;

  while (await Produto.findByPk(produtoInexistente)) {
    produtoInexistente++;
  }

  // Criar servidor exclusivo para os testes
  const app = express();

  app.use(express.json());
  app.use('/produtos', produtosRouter);
  app.use(erroGlobal);

  await new Promise((resolve, reject) => {
    servidor = app.listen(0, '127.0.0.1', resolve);
    servidor.once('error', reject);
  });

  baseURL = `http://127.0.0.1:${servidor.address().port}`;
});

after(async () => {
  try {
    if (servidor) {
      await new Promise((resolve, reject) => {
        servidor.close((erro) => {
          if (erro) reject(erro);
          else resolve();
        });
      });
    }
  } finally {
    await sequelize.close();
  }
});

test('GET /produtos retorna lista de produtos', async () => {
  const resposta = await fetch(`${baseURL}/produtos`);
  const dados = await resposta.json();

  assert.equal(resposta.status, 200);
  assert.ok(Array.isArray(dados));
  assert.ok(dados.length > 0);

  assert.ok(
    dados.some((produto) => produto.id === produtoExistente.id),
  );
});

test('GET /produtos/:id retorna produto existente', async () => {
  const resposta = await fetch(
    `${baseURL}/produtos/${produtoExistente.id}`,
  );

  const dados = await resposta.json();

  assert.equal(resposta.status, 200);
  assert.equal(dados.id, produtoExistente.id);
  assert.equal(dados.nome, produtoExistente.nome);
});

test('GET /produtos/:id retorna 404 para produto inexistente', async () => {
  const resposta = await fetch(
    `${baseURL}/produtos/${produtoInexistente}`,
  );

  const dados = await resposta.json();

  assert.equal(resposta.status, 404);
  assert.ok(Array.isArray(dados.erros));
});

for (const id of ['abc', '0', '-1', '1.5']) {
  test(`GET /produtos/${id} retorna 400 para ID inválido`, async () => {
    const resposta = await fetch(`${baseURL}/produtos/${id}`);
    const dados = await resposta.json();

    assert.equal(resposta.status, 400);
    assert.ok(Array.isArray(dados.erros));
    assert.ok(dados.erros.length > 0);
  });
}