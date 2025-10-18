const db = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const createUser = async (req, res) => {
    const { nombre, password, email } = req.body;

    if (!nombre || !password || !email) {
        return res.status(400).json({ message: 'Faltan datos' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const query = 'INSERT INTO usuario (nombre, password, email) VALUES (?, ?, ?)';
        db.query(query, [nombre, hashedPassword, email], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({ message: 'El correo ya está registrado' });
                }
                return res.status(500).json({ message: 'Error al crear el usuario', error: err });
            }

            console.log('Usuario creado:', { id: result.insertId, nombre: nombre, email: email });
            res.status(201).json({ message: 'Usuario creado', userId: result.insertId });
        });
    } catch (error) {
        console.error('Error en la creación del usuario:', error);
        res.status(500).json({ message: 'Error en la creación del usuario' });
    }
};

const getUsers = (req, res) => {
    const query = 'SELECT id, nombre, email FROM usuario';
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Error al obtener los usuarios', error: err });
        }
        res.json(results);
    });
};

const updateUser = async (req, res) => {
    const { id } = req.params;
    const { nombre, password } = req.body;

    if (!nombre || !password) {
        return res.status(400).json({ message: 'Faltan datos' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const query = 'UPDATE usuario SET nombre = ?, password = ? WHERE id = ?';
        db.query(query, [nombre, hashedPassword, id], (err, result) => {
            if (err) {
                return res.status(500).json({ message: 'Error al actualizar el usuario', error: err });
            }
            res.json({ message: 'Usuario actualizado' });
        });
    } catch (error) {
        console.error('Error al actualizar el usuario:', error);
        res.status(500).json({ message: 'Error al actualizar el usuario' });
    }
};

const deleteUser = (req, res) => {
    const { id } = req.params;

    const query = 'DELETE FROM usuario WHERE id = ?';
    db.query(query, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: 'Error al eliminar el usuario', error: err });
        }
        res.json({ message: 'Usuario eliminado' });
    });
};

const login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Faltan datos' });
    }

    const query = 'SELECT * FROM usuario WHERE email = ?';
    db.query(query, [email], async (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Error en el servidor', error: err });
        }

        if (results.length === 0) {
            return res.status(401).json({ message: 'Credenciales incorrectas' });
        }

        const user = results[0];

        try {
            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) {
                return res.status(401).json({ message: 'Credenciales incorrectas' });
            }

            const JWT_SECRET = 'your_super_secret_key'; 
            const token = jwt.sign(
                { id: user.id, email: user.email },
                JWT_SECRET,
                { expiresIn: '1h' }
            );

            res.json({ message: 'Inicio de sesión exitoso', token: token });

        } catch (error) {
            res.status(500).json({ message: 'Error al verificar la contraseña' });
        }
    });
};

module.exports = {
    createUser,
    getUsers,
    updateUser,
    deleteUser,
    login
};
