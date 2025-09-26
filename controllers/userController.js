const path = require('path');
const bcrypt = require('bcrypt');
const mysql2 = require('mysql2');

const connection = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // ajusta si tu MySQL tiene contraseña
    database: 'productosapp1'
});

// 🧠 Controlador para login
const loginUser = (req, res) => {
    const { username, password, role } = req.body;

    const query = 'SELECT * FROM usuarios WHERE username = ? AND role = ?';
    connection.query(query, [username, role], (err, results) => {
        if (err) {
            console.error('❌ Error en la consulta:', err);
            return res.status(500).send('Error interno del servidor');
        }

        if (results.length === 0) {
            return res.status(401).render('indexUsuario', { error: 'Credenciales incorrectas' });
        }

        const usuario = results[0];

        bcrypt.compare(password, usuario.password, (err, isMatch) => {
            if (err) {
                console.error('❌ Error al comparar contraseñas:', err);
                return res.status(500).send('Error interno');
            }

            if (!isMatch) {
                return res.status(401).render('indexUsuario', { error: 'Credenciales incorrectas' });
            }

            // ✅ Autenticación exitosa
            req.session.usuario = {
                id: usuario.id,
                username: usuario.username,
                role: usuario.role
            };

            // 🔀 Redirección por rol
            if (usuario.role === 'admin') {
                return res.render('menuAdmin', { usuario: usuario.username });
            } else if (usuario.role === 'user') {
                return res.render('menuUsuario', { usuario: usuario.username });
            } else {
                return res.status(403).send('Rol no autorizado');
            }
        });
    });
};

// 🧠 Controlador para logout
const logoutUser = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('❌ Error al cerrar sesión:', err);
            return res.status(500).send('Error al cerrar sesión');
        }
        res.redirect('/');
    });
};

// 🧠 Controlador para registrar usuario (usado en test y en POST /crear)
const registerUser = (req, res) => {
    const { username, password, role } = req.body;

    const queryCheck = 'SELECT * FROM usuarios WHERE username = ?';
    connection.query(queryCheck, [username], (err, results) => {
        if (err) {
            console.error('❌ Error al verificar usuario:', err);
            return res.status(500).json({ error: 'Error interno del servidor' });
        }

        if (results.length > 0) {
            return res.status(400).json({ error: 'El nombre de usuario ya existe' });
        }

        bcrypt.hash(password, 10, (err, hash) => {
            if (err) {
                console.error('❌ Error al cifrar contraseña:', err);
                return res.status(500).json({ error: 'Error al procesar contraseña' });
            }

            const queryInsert = 'INSERT INTO usuarios (username, password, role) VALUES (?, ?, ?)';
            connection.query(queryInsert, [username, hash, role], (error) => {
                if (error) {
                    console.error('❌ Error al insertar usuario:', error);
                    return res.status(500).json({ error: 'Error al registrar usuario' });
                }

                return res.status(200).json({ message: 'Usuario registrado correctamente' });
            });
        });
    });
};

module.exports = {
    loginUser,
    logoutUser,
    registerUser
};