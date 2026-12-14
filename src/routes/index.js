import { Router } from 'express';
import pedidosRouter from './pedidos.routes.js';
import relatoriosRouter from './relatorios.routes.js';
import cuponsRouter from './cupons.routes.js';
import produtosRouter from './produtos.routes.js';
import authRouter from './auth.routes.js';

const router = Router();

router.use('/pedidos', pedidosRouter);
router.use('/relatorios', relatoriosRouter);
router.use('/produtos', produtosRouter);
router.use('/cupons', cuponsRouter);
router.use('/auth', authRouter);

export default router;
