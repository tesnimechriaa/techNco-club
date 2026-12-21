const Avis = require("../models/avisModel");
const Evenement = require("../models/evenementModel");

// 1. Avis d'un événement : GET /api/avis?evenement=<id>
const getAvis = async (req, res) => {
  try {
    const { evenement } = req.query;
    const filtre = evenement ? { evenement } : {};

    const avis = await Avis.find(filtre)
      .populate("membre", "nom")
      .sort({ createdAt: -1 });

    res.status(200).json(avis);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

// 2. Donner un avis : POST /api/avis (membre connecté et participant)
const createAvis = async (req, res) => {
  try {
    const { note, commentaire, evenement } = req.body;

    if (!evenement) {
      return res.status(400).json({ message: "L'événement est obligatoire" });
    }

    // 1. L'événement doit exister
    const ev = await Evenement.findById(evenement);
    if (!ev) {
      return res.status(404).json({ message: "Événement introuvable" });
    }

    // 2. Seul un participant peut donner son avis
    const participe = ev.participants.some((id) => id.equals(req.user._id));
    if (!participe) {
      return res.status(403).json({ message: "Seuls les participants peuvent donner un avis" });
    }

    // 3. Le membre vient du token, jamais du body
    const avis = await Avis.create({ note, commentaire, evenement, membre: req.user._id });
    res.status(201).json(avis);
  } catch (err) {
    // Index unique : un seul avis par membre et par événement
    if (err.code === 11000) {
      return res.status(409).json({ message: "Vous avez déjà donné votre avis" });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

// 3. Supprimer un avis : DELETE /api/avis/:id (son auteur ou un admin)
const deleteAvis = async (req, res) => {
  try {
    const avis = await Avis.findById(req.params.id);
    if (!avis) {
      return res.status(404).json({ message: "Avis introuvable" });
    }

    const estAuteur = avis.membre.equals(req.user._id);
    if (!estAuteur && req.user.role !== "admin") {
      return res.status(403).json({ message: "Vous ne pouvez supprimer que vos avis" });
    }

    await avis.deleteOne();
    res.status(200).json({ message: "Avis supprimé", id: req.params.id });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAvis, createAvis, deleteAvis };