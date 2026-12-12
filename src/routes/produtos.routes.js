import { Router } from 'express';
import * as produtoController from '../controllers/produtoController.js';
import { validateMiddleware } from '../middlewares/validateMiddleware.js';
import { produtoIdSchema } from '../schemas/produtoSchema.js';

const router = Router();

router.get('/', produtoController.listarProdutos);

router.get(
  '/:produtoId',
  validateMiddleware(produtoIdSchema, 'params'),
  produtoController.buscarProdutoPorId,
);

export default router;