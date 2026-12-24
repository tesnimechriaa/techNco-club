const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors"); // NOUVEAU
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const evenementRoutes = require("./routes/evenementRoutes");
const atelierRoutes = require("./routes/atelierRoutes");
const avisRoutes = require("./routes/avisRoutes");
const carteRoutes = require("./routes/carteRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares globaux
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" })); // NOUVEAU
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/evenements", evenementRoutes);
app.use("/api/ateliers", atelierRoutes);
app.use("/api/avis", avisRoutes);
app.use("/api/cartes", carteRoutes);

app.get("/", (req, res) => {
  res.status(200).json({ message: "API Tech'N'Co en marche" });
});

const demarrer = async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Serveur en écoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Erreur de démarrage :", err.message);
    process.exit(1);
  }
};

demarrer();