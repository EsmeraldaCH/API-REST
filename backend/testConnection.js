const Firebird = require('node-firebird');

const options = {
  host: '127.0.0.1',
  port: 3050,
  database: "C:\Users\esmer\API-REST\backend\PRUEBAPROG.FDB",
  user: 'SYSDBA',
  password: 'masterkey'
};

Firebird.attach(options, (err, db) => {
  if (err) {
    console.error('Error al conectar:', err.message);
  } else {
    console.log('Conectado correctamente a la base de datos!');
    db.detach();
  }
});
