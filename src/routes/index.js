import { Router } from 'express';
import pedidosRouter from './pedidos.routes.js';
import relatoriosRouter from './relatorios.routes.js';
import produtosRouter from './produtos.routes.js';

const router = Router();

router.use('/pedidos', pedidosRouter);
router.use('/relatorios', relatoriosRouter);
router.use('/produtos', produtosRouter);

// cupons e auth entram aqui depois

export default router;