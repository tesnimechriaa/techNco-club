const express = require("express");
const { getMaCarte, getCartes, createCarte } = require("../controllers/carteController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/me", protect, getMaCarte);
router.get("/", protect, adminOnly, getCartes);
router.post("/", protect, adminOnly, createCarte);

module.exports = router;