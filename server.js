const express = require("express");
const app = express();

// Endpoint de tu API
app.get("/terra-datos", (req, res) => {
  res.json({
    imagenes: "3.2M+",
    dias_orbita: "9,210",
    orbitas: "132,005+",
    datos_archivados: "4.2 PB"
  });
});

// Puerto local
const PORT = 3000;
app.listen(PORT, () => console.log(`✅ API corriendo en http://localhost:${PORT}/terra-datos`));


