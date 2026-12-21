const mongoose = require("mongoose");

const atelierSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, "Le titre est obligatoire"],
      trim: true
    },
    animateur: {
      type: String,
      required: [true, "L'animateur est obligatoire"]
    },
    duree: {
      type: Number,
      min: [15, "La durée minimum est de 15 minutes"],
      default: 60
    },
    evenement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Evenement",
      required: [true, "L'événement est obligatoire"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Atelier", atelierSchema);