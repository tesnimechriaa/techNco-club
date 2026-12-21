const mongoose = require("mongoose");

const avisSchema = new mongoose.Schema(
  {
    note: {
      type: Number,
      required: [true, "La note est obligatoire"],
      min: [1, "La note minimum est 1"],
      max: [5, "La note maximum est 5"]
    },
    commentaire: {
      type: String,
      maxlength: [300, "Le commentaire ne peut pas dépasser 300 caractères"]
    },
    membre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Le membre est obligatoire"]
    },
    evenement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Evenement",
      required: [true, "L'événement est obligatoire"]
    }
  },
  { timestamps: true }
);

// Un membre donne un seul avis par événement
avisSchema.index({ membre: 1, evenement: 1 }, { unique: true });

module.exports = mongoose.model("Avis", avisSchema);