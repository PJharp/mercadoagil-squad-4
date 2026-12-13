import { Router } from 'express';

import {
  aplicarCupom,
  cancelarPedido,
  confirmarPedido,
  criarPedido,
  listarPedidos,
} from '../controllers/pedidoController.js';
import { autenticar } from '../middlewares/auth.js';

const router = Router();

router.use(autenticar);
router.post('/', criarPedido);
router.post('/:pedidoId/cupons', aplicarCupom);
router.post('/:pedidoId/confirmar', confirmarPedido);
router.post('/:pedidoId/cancelar', cancelarPedido);
router.get('/', listarPedidos);

export default router;
