import { Router } from 'express';

import { autenticar } from '../middlewares/auth.js';

import {
  aplicarCupom,
  cancelarPedido,
  confirmarPedido,
  criarPedido,
  listarPedidos,
} from '../controllers/pedidoController.js';

const router = Router();

// Exige autenticação JWT em todas as rotas de pedidos.
router.use(autenticar);

router.post('/', criarPedido);
router.post('/:pedidoId/cupons', aplicarCupom);
router.post('/:pedidoId/confirmar', confirmarPedido);
router.post('/:pedidoId/cancelar', cancelarPedido);
router.get('/', listarPedidos);

export default router;
