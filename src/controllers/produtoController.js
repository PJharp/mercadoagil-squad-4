import * as produtoService from '../services/produtoService.js';

export async function listarProdutos(_req, res) {
  const produtos = await produtoService.listarProdutos();

  return res.status(200).json(produtos);
}

export async function buscarProdutoPorId(req, res) {
  const produto = await produtoService.buscarProdutoPorId(
    req.params.produtoId
  );

  return res.status(200).json(produto);
}