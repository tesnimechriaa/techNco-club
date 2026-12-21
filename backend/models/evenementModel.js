const mongoose = require("mongoose");

const evenementSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, "Le titre est obligatoire"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "La description est obligatoire"]
    },
    categorie: {
      type: String,
      enum: ["Tech", "Culture", "Sport"],
      required: [true, "La catégorie est obligatoire"]
    },
    date: {
      type: Date,
      required: [true, "La date est obligatoire"]
    },
    lieu: {
      type: String,
      required: [true, "Le lieu est obligatoire"]
    },
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Evenement", evenementSchema);