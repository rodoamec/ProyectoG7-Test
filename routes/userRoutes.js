const express = require('express'); 

const router = express.Router(); 

 

const userController = require('../controllers/userController'); 

 router.get('/crear', (req, res) => {
    res.render('crearUsuario'); 
});

const bcrypt = require('bcrypt');
const connection = require('../config/db'); // o tu conexión directa

router.post('/crear', (req, res) => {
    const { username, password, role } = req.body;

    connection.query('SELECT * FROM usuarios WHERE username = ?', [username], (err, results) => {
        if (err) return res.status(500).send('Error en la base de datos');
        if (results.length > 0) return res.send('⚠️ El usuario ya existe');

        bcrypt.hash(password, 10, (err, hash) => {
            if (err) return res.status(500).send('Error al cifrar contraseña');

            const query = 'INSERT INTO usuarios (username, password, role) VALUES (?, ?, ?)';
            connection.query(query, [username, hash, role], (error) => {
                if (error) return res.status(500).send('Error al crear usuario');
                res.send('✅ Usuario creado correctamente');
            });
        });
    });
});

// Ruta para iniciar sesión 

router.post('/login', userController.loginUser); 

 

// Ruta para cerrar sesión 

router.post('/logout', userController.logoutUser); 

 

// Ruta para mostrar el formulario de login (opcional) 

router.get('/login', (req, res) => { 

    res.render('indexUsuario'); // si usas EJS, reemplaza por render 

    // res.render('indexUsuario'); // si tienes motor de plantillas configurado 

}); 

 

module.exports = router; 