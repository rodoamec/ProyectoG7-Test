// Importa el módulo mysql2 para trabajar con la base de datos
const mysql2 = require('mysql2');

// Importa bcrypt para manejar contraseñas seguras
const bcrypt = require('bcrypt');

// Conexión con la base de datos
const connection = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'productosapp1'
});

// Función para autenticar usuarios
const authenticateUser = (username, password, callback) => {
    const query = 'SELECT * FROM usuarios WHERE username = ?';

    connection.query(query, [username], (error, results) => {
        if (error) return callback(error, null);
        if (results.length === 0) return callback(null, null);

        const user = results[0];

        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) return callback(err, null);
            if (isMatch) {
                // Devuelve solo los datos necesarios
                return callback(null, {
                    id: user.id,
                    username: user.username,
                    role: user.role
                });
            } else {
                return callback(null, null);
            }
        });
    });
};

module.exports = {
    authenticateUser
};