const mongoose = require("mongoose");

const carteSchema = new mongoose.Schema(
  {
    numero: {
      type: String,
      required: [true, "Le numéro est obligatoire"],
      unique: true
    },
    dateAdhesion: {
      type: Date,
      default: Date.now
    },
    membre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Le membre est obligatoire"],
      unique: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Carte", carteSchema);