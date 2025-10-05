const express = require('express');
const cors = require('cors');
const app = express();

// Configuración: puedes cambiar estas variables
const PORT = process.env.PORT || 4000;        // Puerto del servidor
const API_PATH = process.env.API_PATH || '/mi-api/stats'; // Ruta de la API

app.use(cors());

// Datos de la API
const stats = [
    { number: "22km", label: "Resolución Espacial" },
    { number: "15km", label: "Altitud de Medición" },
    { number: "25", label: "Años de Datos CO" },
    { number: "100%", label: "Cobertura Global" }
];

// Ruta de la API dinámica
app.get(API_PATH, (req, res) => {
    res.json(stats);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}${API_PATH}`);
});
