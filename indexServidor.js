const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const session = require('express-session');
const bcrypt = require('bcrypt');
const mysql2 = require('mysql2');
const userRoutes = require('./routes/userRoutes'); // Asegúrate que la carpeta se llama "routes" en minúscula

const app = express();

// 🔧 Motor de plantillas EJS
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// 🔧 Middlewares
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));
app.use(session({
    secret: 'secreto',
    resave: false,
    saveUninitialized: true
}));

// 🔧 Conexión a la base de datos
const connection = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Ajusta si tu MySQL tiene contraseña
    database: 'productosapp1'
});

// 🛠️ Inserta usuario de prueba si no existe
const crearUsuario = (username, password, role) => {
    connection.query('SELECT * FROM usuarios WHERE username = ?', [username], (err, results) => {
        if (err) return console.error('❌ Error al consultar:', err);
        if (results.length > 0) {
            console.log('ℹ️ El usuario ya existe. No se insertó.');
            return;
        }

        bcrypt.hash(password, 10, (err, hash) => {
            if (err) return console.error('❌ Error al cifrar:', err);

            const query = 'INSERT INTO usuarios (username, password, role) VALUES (?, ?, ?)';
            connection.query(query, [username, hash, role], (error, res) => {
                if (error) return console.error('❌ Error al insertar:', error);
                console.log('✅ Usuario creado con ID:', res.insertId);
            });
        });
    });
};

// 👉 Ejecuta una sola vez para crear el usuario
crearUsuario('admin', '123456', 'admin');

// 🏠 Ruta principal
app.get('/', (req, res) => {
    res.render('indexUsuario'); // Asegúrate que indexUsuario.ejs esté en /views
});

// 🔗 Conexión de rutas
app.use('/', userRoutes);

// 🚀 Inicio del servidor
const PORT = 3005;
app.listen(PORT, () => {
    console.log(`✅ Servidor iniciado en http://localhost:${PORT}`);
});