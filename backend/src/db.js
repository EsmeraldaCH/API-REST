const Firebird = require('node-firebird');

const options = {
  host: process.env.FB_HOST || '127.0.0.1',
  port: process.env.FB_PORT ? parseInt(process.env.FB_PORT) : 3050,
  database: process.env.FB_DB,
  user: process.env.FB_USER || 'SYSDBA',
  password: process.env.FB_PASSWORD || 'masterkey',
  role: null,
  pageSize: 4096
};

let pool = null;

function initPool() {
  if (pool) return pool;
  pool = Firebird.pool(5, options);
  return pool;
}

function query(sql, params = []) {
  return new Promise((resolve, reject) => {
    const p = initPool();
    p.get((err, db) => {
      if (err) return reject(err);
      db.query(sql, params, (qerr, result) => {
        db.detach();
        if (qerr) return reject(qerr);
        resolve(result);
      });
    });
  });
}

module.exports = { initPool, query };
