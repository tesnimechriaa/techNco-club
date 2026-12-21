const Evenement = require("../models/evenementModel");
const Atelier = require("../models/atelierModel");
const Avis = require("../models/avisModel");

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

// 4. Modifier un événement : PUT /api/evenements/:id (admin)
const updateEvenement = async (req, res) => {
  try {
    const { titre, description, categorie, date, lieu } = req.body;
    const evenement = await Evenement.findByIdAndUpdate(
      req.params.id,
      { titre, description, categorie, date, lieu },
      { new: true, runValidators: true }
    ).populate("participants", "nom email");

    if (!evenement) {
      return res.status(404).json({ message: "Événement introuvable" });
    }
    res.status(200).json(evenement);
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

// 5. Supprimer un événement : DELETE /api/evenements/:id (admin)
const deleteEvenement = async (req, res) => {
  try {
    const evenement = await Evenement.findByIdAndDelete(req.params.id);
    if (!evenement) {
      return res.status(404).json({ message: "Événement introuvable" });
    }

    // On supprime aussi ses ateliers et ses avis
    await Atelier.deleteMany({ evenement: req.params.id });
    await Avis.deleteMany({ evenement: req.params.id });

    res.status(200).json({ message: "Événement supprimé", id: req.params.id });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

// 6. S'inscrire : POST /api/evenements/:id/inscription (membre connecté)
const inscrire = async (req, res) => {
  try {
    const evenement = await Evenement.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { participants: req.user._id } },
      { new: true }
    ).populate("participants", "nom email");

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

// 7. Se désinscrire : DELETE /api/evenements/:id/inscription (membre connecté)
const desinscrire = async (req, res) => {
  try {
    const evenement = await Evenement.findByIdAndUpdate(
      req.params.id,
      { $pull: { participants: req.user._id } },
      { new: true }
    ).populate("participants", "nom email");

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

module.exports = {
  getEvenements,
  getEvenementById,
  createEvenement,
  updateEvenement,
  deleteEvenement,
  inscrire,
  desinscrire
};