import { Router } from 'express';

import { autenticar } from '../middlewares/auth.js';

import {
  aplicarCupom,
  buscarPedidoPorId,
  cancelarPedido,
  confirmarPedido,
  criarPedido,
  listarPedidos,
} from '../controllers/pedidoController.js';
import { autenticar, autorizar } from '../middlewares/auth.js';
import { validateMiddleware } from '../middlewares/validateMiddleware.js';
import {
  aplicarCupomSchema,
  criarPedidoSchema,
  pedidoIdApiSchema,
} from '../schemas/criarPedidoSchema.js';

const router = Router();
const autorizarCliente = autorizar('cliente');
const autorizarConsulta = autorizar('cliente', 'admin');
const validarPedidoId = validateMiddleware(pedidoIdApiSchema, 'params');

// Exige autenticação JWT em todas as rotas de pedidos.
router.use(autenticar);

router.post('/', criarPedido);
router.post('/:pedidoId/cupons', aplicarCupom);
router.post('/:pedidoId/confirmar', confirmarPedido);
router.post('/:pedidoId/cancelar', cancelarPedido);
router.get('/', listarPedidos);

export default router;
