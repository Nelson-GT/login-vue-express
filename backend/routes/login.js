const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.join(__dirname, '..', 'usuarios.json');

function leerJson() {
    try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
    } catch (error) {
    return { users: [] };
    }
}

router.post('/', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email y contraseña son requeridos' });
    }
    try {
        const usuarios = leerJson();
        const usuario = usuarios.usuarios.find(u => u.email === email);
        const user = usuarios.usuarios.find(u => u.email === email);
        if (!user) {
            return res.status(401).json({ message: 'El correo que ha introducido no se encuentra asociado a ningún usuario.' });
        }
        const matchContraseña = await bcrypt.compare(password, usuario.password);
        if (!matchContraseña) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }
        res.status(200).json({ message: 'Inicio de sesión exitoso' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
});

module.exports = router;