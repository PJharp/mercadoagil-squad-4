
import { Produto } from '../models/sequelize/index.js';
import { ErroHttp } from '../middlewares/erros.js';

export async function listarProdutos() {
  return await Produto.findAll({
    where: {
      ativo: true,
    },
    order: [['id', 'ASC']],
  });
}

export async function buscarProdutoPorId(id) {
  const produto = await Produto.findOne({
    where: {
      id,
      ativo: true,
    },
  });

  if (!produto) {
    throw new ErroHttp(404, 'Produto não encontrado.');
  }

  return produto;
}
