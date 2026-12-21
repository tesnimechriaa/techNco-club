const express = require("express");
const {
  getEvenements,
  getEvenementById,
  createEvenement,
  updateEvenement,
  deleteEvenement,
  inscrire,
  desinscrire
} = require("../controllers/evenementController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

const router = express.Router();

// Lecture : tout le monde
router.get("/", getEvenements);
router.get("/:id", getEvenementById);

// Gestion : admin seulement
router.post("/", protect, adminOnly, createEvenement);
router.put("/:id", protect, adminOnly, updateEvenement);
router.delete("/:id", protect, adminOnly, deleteEvenement);

// Inscription : membre connecté
router.post("/:id/inscription", protect, inscrire);
router.delete("/:id/inscription", protect, desinscrire);

module.exports = router;