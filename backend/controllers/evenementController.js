const Evenement = require("../models/evenementModel");

// 1. Liste des événements : GET /api/evenements (filtre ?categorie=Sport)
const getEvenements = async (req, res) => {
  try {
    const { categorie } = req.query;
    const filtre = categorie ? { categorie } : {};

    const evenements = await Evenement.find(filtre)
      .populate("participants", "nom email")
      .sort({ date: 1 });

    res.status(200).json(evenements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. Un événement : GET /api/evenements/:id
const getEvenementById = async (req, res) => {
  try {
    const evenement = await Evenement.findById(req.params.id)
      .populate("participants", "nom email");

    if (!evenement) {
      return res.status(404).json({ message: "Événement introuvable" });
    }
    res.status(200).json(evenement);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

// 3. Créer un événement : POST /api/evenements (admin)
const createEvenement = async (req, res) => {
  try {
    const { titre, description, categorie, date, lieu } = req.body;
    const evenement = await Evenement.create({ titre, description, categorie, date, lieu });
    res.status(201).json(evenement);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getEvenements, getEvenementById, createEvenement };