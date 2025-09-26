const mysql2 = require('mysql2');

const connection = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // ajusta si tu MySQL tiene contraseña
    database: 'productosapp1'
});

module.exports = connection;