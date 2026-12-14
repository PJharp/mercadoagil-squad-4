import { Router } from 'express';

import {
  aplicarCupom,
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
const validarPedidoId = validateMiddleware(pedidoIdApiSchema, 'params');

router.use(autenticar);
router.post(
  '/',
  autorizarCliente,
  validateMiddleware(criarPedidoSchema),
  criarPedido,
);
router.post(
  '/:pedidoId/cupons',
  autorizarCliente,
  validarPedidoId,
  validateMiddleware(aplicarCupomSchema),
  aplicarCupom,
);
router.post(
  '/:pedidoId/confirmar',
  autorizarCliente,
  validarPedidoId,
  confirmarPedido,
);
router.post(
  '/:pedidoId/cancelar',
  autorizarCliente,
  validarPedidoId,
  cancelarPedido,
);
router.get('/', listarPedidos);

export default router;
