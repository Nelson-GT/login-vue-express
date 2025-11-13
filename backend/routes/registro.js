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
        return { id: 1, usuarios: [] }; 
    }
}

function escribirJson(data) {
    try {
        const dataString = JSON.stringify(data, null, 4);
        fs.writeFileSync(dbPath, dataString, 'utf8');
    } catch (error) {
        console.error("Error escribiendo en la DB:", error);
    }
}

router.post('/', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email y contraseña son requeridos' });
    }
    try {
    const usuarios = leerJson();
    const userExists = usuarios.usuarios.find(user => user.email === email);
    if (userExists) {
        return res.status(400).json({ message: 'El email ya está registrado' });
    }
    const contraseñaHash = await bcrypt.hash(password, 10);
    const usuarioNuevo = {
        id: usuarios.id,
        email: email,
        password: contraseñaHash, 
    };
    usuarios.usuarios.push(usuarioNuevo);
    usuarios.id = usuarios.id + 1;
    escribirJson(usuarios);
    res.status(201).json({
        message: 'Usuario registrado exitosamente',
        user: { id: usuarioNuevo.id, email: usuarioNuevo.email }
    });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
});

module.exports = router;