// 1. On charge les bibliothèques
const express = require("express");
const dotenv = require("dotenv");

// 2. On lit le fichier .env
dotenv.config();

// 3. On crée l'application
const app = express();
const PORT = process.env.PORT || 5000;

// 4. Middleware pour lire le JSON envoyé par le client
app.use(express.json());

// 5. Route d'accueil
app.get("/", (req, res) => {
  res.status(200).json({ message: "API Nejma en marche" });
});

// 6. On démarre le serveur
app.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});