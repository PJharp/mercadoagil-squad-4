import { Router } from 'express';
import authRouter from './auth.routes.js';
import pedidosRouter from './pedidos.routes.js';
import relatoriosRouter from './relatorios.routes.js';

const router = Router();

router.use('/auth', authRouter);
router.use('/pedidos', pedidosRouter);
router.use('/relatorios', relatoriosRouter);

export default router;
