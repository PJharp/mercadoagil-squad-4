
import express from 'express';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import swaggerUi from 'swagger-ui-express';

import { logger } from './middlewares/logger.js';
import {
  rotaNaoEncontrada,
  erroGlobal,
} from './middlewares/erros.js';
import rotas from './routes/index.js';

const openapiDocument = parse(
  readFileSync(
    new URL('../docs/openapi.yaml', import.meta.url),
    'utf8',
  ),
);

const app = express();

app.use(express.json());
app.use(logger);

app.get('/saude', (req, res) =>
  res.status(200).json({ status: 'ok' }),
);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

app.use(rotas);
app.use(rotaNaoEncontrada);
app.use(erroGlobal);

export default app;
