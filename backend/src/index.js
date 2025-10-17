require('dotenv').config();
const express = require('express');
const cors = require('cors');
const articulosRouter = require('./routes/articulos');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, service: 'fyttsa-firebird-api' }));

app.use('/v1/public', articulosRouter);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}. Swagger UI: http://localhost:${PORT}/docs`);
});
