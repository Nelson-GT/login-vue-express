require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || null;

if (PORT === null) {
    console.error("Error: PORT no está definido en el archivo .env");
    process.exit(1);
}

app.use(cors());
app.use(express.json());

// RUTAS *************************************************************

const loginRoutes = require("./routes/login");
const registroRoutes = require("./routes/registro");

// DECLARACIÓN *************************************************************
app.use("/registro", registroRoutes);
app.use("/login", loginRoutes);


app.get('/', (req, res) => {
    res.send(':D');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});