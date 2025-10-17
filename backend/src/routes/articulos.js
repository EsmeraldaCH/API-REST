    const express = require('express');
    const router = express.Router();
    const db = require('../db');

    function parseLimitOffset(req) {
      let limit = parseInt(req.query.limit || '50', 10);
      let offset = parseInt(req.query.offset || '0', 10);
      if (isNaN(limit) || limit <= 0) limit = 50;
      if (limit > 100) limit = 100;
      if (isNaN(offset) || offset < 0) offset = 0;
      return { limit, offset };
    }

    router.get('/articulos', async (req, res) => {
      try {
        const q = (req.query.q || '').trim();
        const { limit, offset } = parseLimitOffset(req);

        let where = '1=1';
        const params = [];

        if (q) {
          const likeQ = `%${q.replace(/[%_]/g, '\\$&')}%`;
          where = '(a.NOMBRE LIKE ? OR c.CLAVE_ARTICULO LIKE ?)';
          params.push(likeQ, likeQ);
        }

        // Using ROWS x TO y for Firebird pagination; adjust if your server/version differs.
        const sql = `
          SELECT DISTINCT
            a.ARTICULO_ID as ARTICULO_ID,
            a.NOMBRE as NOMBRE,
            a.ESTATUS as ESTATUS
          FROM ARTICULOS a
          LEFT JOIN CLAVES_ARTICULOS c ON c.ARTICULO_ID = a.ARTICULO_ID
          WHERE ${where}
          ORDER BY a.ARTICULO_ID
          ROWS ${offset + 1} TO ${offset + limit}
        `;

        const rows = await db.query(sql, params);
        res.json(rows.map(r => ({
          ARTICULO_ID: r.ARTICULO_ID,
          NOMBRE: r.NOMBRE,
          ESTATUS: r.ESTATUS
        })));
      } catch (err) {
        console.error('GET /articulos error', err);
        res.status(500).json({ error: 'Error interno' });
      }
    });

    router.get('/articulos/:id', async (req, res) => {
      try {
        const id = req.params.id;
        const sql = `SELECT a.ARTICULO_ID as ARTICULO_ID, a.NOMBRE as NOMBRE, a.ESTATUS as ESTATUS
                     FROM ARTICULOS a WHERE a.ARTICULO_ID = ?`;
        const rows = await db.query(sql, [id]);
        if (!rows || rows.length === 0) return res.status(404).json({ error: 'Artículo no encontrado' });
        const r = rows[0];
        res.json({ ARTICULO_ID: r.ARTICULO_ID, NOMBRE: r.NOMBRE, ESTATUS: r.ESTATUS });
      } catch (err) {
        console.error('GET /articulos/:id error', err);
        res.status(500).json({ error: 'Error interno' });
      }
    });

    router.get('/articulos/:id/claves', async (req, res) => {
      try {
        const id = req.params.id;
        const q = (req.query.q || '').trim();
        let params = [id];
        let where = 'ca.ARTICULO_ID = ?';
        if (q) {
          where += ' AND ca.CLAVE_ARTICULO LIKE ?';
          params.push(`%${q.replace(/[%_]/g, '\\$&')}%`);
        }

        const sql = `
          SELECT ca.CLAVE_ARTICULO as CLAVE_ARTICULO, ca.UNIDAD_VENTA as UNIDAD_VENTA
          FROM CLAVES_ARTICULOS ca
          WHERE ${where}
          ORDER BY ca.CLAVE_ARTICULO
        `;
        const rows = await db.query(sql, params);
        res.json(rows.map(r => ({ CLAVE_ARTICULO: r.CLAVE_ARTICULO, UNIDAD_VENTA: r.UNIDAD_VENTA })));
      } catch (err) {
        console.error('GET /articulos/:id/claves error', err);
        res.status(500).json({ error: 'Error interno' });
      }
    });

    router.get('/claves/:clave', async (req, res) => {
      try {
        const clave = req.params.clave;
        const sql = `
          SELECT a.ARTICULO_ID as ARTICULO_ID, a.NOMBRE as NOMBRE, a.ESTATUS as ESTATUS
          FROM CLAVES_ARTICULOS ca
          JOIN ARTICULOS a ON a.ARTICULO_ID = ca.ARTICULO_ID
          WHERE ca.CLAVE_ARTICULO = ?
        `;
        const rows = await db.query(sql, [clave]);
        if (!rows || rows.length === 0) return res.status(404).json({ error: 'Clave no encontrada' });
        res.json({ ARTICULO_ID: rows[0].ARTICULO_ID, NOMBRE: rows[0].NOMBRE, ESTATUS: rows[0].ESTATUS });
      } catch (err) {
        console.error('GET /claves/:clave error', err);
        res.status(500).json({ error: 'Error interno' });
      }
    });

    module.exports = router;
