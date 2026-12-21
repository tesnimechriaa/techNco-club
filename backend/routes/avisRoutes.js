const express = require("express");
const { getAvis, createAvis, deleteAvis } = require("../controllers/avisController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", getAvis);
router.post("/", protect, createAvis);
router.delete("/:id", protect, deleteAvis);

module.exports = router;