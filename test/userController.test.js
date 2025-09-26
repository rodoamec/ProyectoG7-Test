const httpMocks = require('node-mocks-http');
const userController = require('../controllers/userController');

// Simula la conexión y el hash
jest.mock('mysql2', () => ({
    createConnection: () => ({
        query: (sql, params, callback) => {
            if (sql.includes('SELECT')) {
                callback(null, []); // Simula que el usuario no existe
            } else if (sql.includes('INSERT')) {
                callback(null, { affectedRows: 1 }); // Simula inserción exitosa
            }
        }
    })
}));

jest.mock('bcrypt', () => ({
    hash: (password, saltRounds, callback) => callback(null, 'hashedPassword')
}));

describe('userController.registerUser', () => {
    it('debería registrar un usuario correctamente y devolver un estado 200', () => {
        const request = httpMocks.createRequest({
            method: 'POST',
            url: '/crear',
            body: {
                username: 'testuser',
                password: 'password123',
                role: 'user'
            }
        });

        const response = httpMocks.createResponse();

        userController.registerUser(request, response);

        const data = response._getJSONData();
        expect(response.statusCode).toBe(200);
        expect(data).toEqual({ message: 'Usuario registrado correctamente' });
    });
});


