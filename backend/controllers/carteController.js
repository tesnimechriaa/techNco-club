const Carte = require("../models/carteModel");
const User = require("../models/userModel");
const genererNumero = require("../utils/genererNumero");

// 1. Ma carte : GET /api/cartes/me (membre connecté)
const getMaCarte = async (req, res) => {
  try {
    const carte = await Carte.findOne({ membre: req.user._id }).populate("membre", "nom email");
    if (!carte) {
      return res.status(404).json({ message: "Vous n'avez pas encore de carte" });
    }
    res.status(200).json(carte);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. Toutes les cartes : GET /api/cartes (admin)
const getCartes = async (req, res) => {
  try {
    const cartes = await Carte.find().populate("membre", "nom email");
    res.status(200).json(cartes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. Créer la carte d'un membre : POST /api/cartes (admin)
const createCarte = async (req, res) => {
  try {
    const { membreId } = req.body;
    if (!membreId) {
      return res.status(400).json({ message: "membreId est obligatoire" });
    }

    const membre = await User.findById(membreId);
    if (!membre) {
      return res.status(404).json({ message: "Membre introuvable" });
    }

    const carte = await Carte.create({ numero: genererNumero(membre._id), membre: membre._id });
    res.status(201).json(carte);
  } catch (err) {
    // Index unique sur "membre" : une seule carte par membre (1:1)
    if (err.code === 11000) {
      return res.status(409).json({ message: "Ce membre a déjà une carte" });
    }
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMaCarte, getCartes, createCarte };