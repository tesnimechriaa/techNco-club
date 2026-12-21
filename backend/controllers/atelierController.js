const Atelier = require("../models/atelierModel");
const Evenement = require("../models/evenementModel");

// 1. Liste des ateliers : GET /api/ateliers (filtre ?evenement=<id>)
const getAteliers = async (req, res) => {
  try {
    const { evenement } = req.query;
    const filtre = evenement ? { evenement } : {};

    const ateliers = await Atelier.find(filtre).populate("evenement", "titre date");
    res.status(200).json(ateliers);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

// 2. Créer un atelier : POST /api/ateliers (admin)
const createAtelier = async (req, res) => {
  try {
    const { titre, animateur, duree, evenement } = req.body;

    if (!evenement) {
      return res.status(400).json({ message: "L'événement est obligatoire" });
    }

    // L'événement doit exister
    const existe = await Evenement.findById(evenement);
    if (!existe) {
      return res.status(404).json({ message: "Événement introuvable" });
    }

    const atelier = await Atelier.create({ titre, animateur, duree, evenement });
    res.status(201).json(atelier);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

// 3. Modifier un atelier : PUT /api/ateliers/:id (admin)
const updateAtelier = async (req, res) => {
  try {
    const { titre, animateur, duree } = req.body;
    const atelier = await Atelier.findByIdAndUpdate(
      req.params.id,
      { titre, animateur, duree },
      { new: true, runValidators: true }
    );

    if (!atelier) {
      return res.status(404).json({ message: "Atelier introuvable" });
    }
    res.status(200).json(atelier);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

// 4. Supprimer un atelier : DELETE /api/ateliers/:id (admin)
const deleteAtelier = async (req, res) => {
  try {
    const atelier = await Atelier.findByIdAndDelete(req.params.id);
    if (!atelier) {
      return res.status(404).json({ message: "Atelier introuvable" });
    }
    res.status(200).json({ message: "Atelier supprimé", id: req.params.id });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAteliers, createAtelier, updateAtelier, deleteAtelier };