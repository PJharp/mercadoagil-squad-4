import { UniqueConstraintError } from 'sequelize';
import { Cupom } from '../models/sequelize/Cupom.js';
import { sequelize } from '../config/db.js';
import { ErroHttp } from '../middlewares/erros.js';

function tratarErroCupom(erro) {
  if (erro instanceof UniqueConstraintError) {
    throw new ErroHttp(409, 'Já existe um cupom com esse código.');
  }

  throw erro;
}

export async function listarCupons() {
  return Cupom.findAll({
    where: { ativo: true },
    order: [['id', 'ASC']],
  });
}

export async function buscarCupomPorId(id) {
  const cupom = await Cupom.findOne({
    where: { id, ativo: true },
  });

  if (!cupom) {
    throw new ErroHttp(404, 'Cupom não encontrado.');
  }

  return cupom;
}

export async function criarCupom(dados) {
  try {
    return await Cupom.create({
      ...dados,
      ativo: true,
    });
  } catch (erro) {
    tratarErroCupom(erro);
  }
}

export async function atualizarCupom(id, dados) {
  try {
    return await sequelize.transaction(async (transaction) => {
      const cupom = await Cupom.findOne({
        where: { id, ativo: true },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (!cupom) {
        throw new ErroHttp(404, 'Cupom não encontrado.');
      }

      const tipo = dados.tipo ?? cupom.tipo;
      const valor = dados.valor ?? Number(cupom.valor);

      if (tipo === 'percentual' && valor > 100) {
        throw new ErroHttp(400, 'Cupom percentual não pode passar de 100%.');
      }

      return cupom.update(dados, {
        transaction,
        fields: [
          'codigo',
          'tipo',
          'valor',
          'validade',
          'valor_minimo',
          'cumulativo',
        ],
      });
    });
  } catch (erro) {
    tratarErroCupom(erro);
  }
}

export async function excluirCupom(id) {
  return sequelize.transaction(async (transaction) => {
    const cupom = await Cupom.findOne({
      where: { id, ativo: true },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!cupom) {
      throw new ErroHttp(404, 'Cupom não encontrado.');
    }

    await cupom.update({ ativo: false }, { transaction });
  });
}
