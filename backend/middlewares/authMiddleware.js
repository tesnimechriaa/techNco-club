const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// Vérifie le token : Authorization: Bearer <token>
const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    // 1. Le token est-il présent ?
    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Non autorisé, token manquant" });
    }

    // 2. Extraire le token et vérifier sa signature
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Retrouver l'utilisateur
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "Non autorisé, utilisateur introuvable" });
    }

    // 4. Le garder pour la suite et passer au contrôleur
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Non autorisé, token invalide ou expiré" });
  }
};

// Réservé aux administrateurs (toujours après protect)
const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Accès réservé aux administrateurs" });
  }
  next();
};

module.exports = { protect, adminOnly };