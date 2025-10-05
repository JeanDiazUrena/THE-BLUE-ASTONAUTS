const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000; // Cambia el puerto si quieres

app.use(cors()); // Permite que cualquier front-end consuma la API

// Datos de la API
let stats = [
  { number: 25, label: "Años en Órbita" },
  { number: 705, label: "Km de Altitud" },
  { number: 5, label: "Instrumentos Científicos" },
  { number: 99, label: "Minutos por Órbita" },
];

// Endpoint GET para obtener los stats
app.get("/api/stats", (req, res) => {
  res.json(stats);
});

// Opcional: Endpoint POST para actualizar los stats dinámicamente
app.use(express.json());
app.post("/api/stats", (req, res) => {
  stats = req.body; // Espera un array con { number, label }
  res.json({ message: "Datos actualizados", stats });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://0.0.0.0:${PORT}`);
});
