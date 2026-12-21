const express = require("express");
const {
  getAteliers,
  createAtelier,
  updateAtelier,
  deleteAtelier
} = require("../controllers/atelierController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", getAteliers);
router.post("/", protect, adminOnly, createAtelier);
router.put("/:id", protect, adminOnly, updateAtelier);
router.delete("/:id", protect, adminOnly, deleteAtelier);

module.exports = router;