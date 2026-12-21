const express = require("express");
const {
  getEvenements,
  getEvenementById,
  createEvenement
} = require("../controllers/evenementController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", getEvenements);
router.get("/:id", getEvenementById);
router.post("/", protect, adminOnly, createEvenement);

module.exports = router;