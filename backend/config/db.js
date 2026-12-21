const dns = require("dns");
const mongoose = require("mongoose");

// DNS publics : évite l'erreur querySrv ECONNREFUSED
dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function connectDB(uri) {
  if (!uri) {
    throw new Error("MONGODB_URI est manquant dans le fichier .env");
  }
  await mongoose.connect(uri);
  console.log("Connexion à MongoDB Atlas réussie");
}

module.exports = connectDB;