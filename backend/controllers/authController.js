const bcrypt = require("bcryptjs");
const User = require("../models/userModel");
const Carte = require("../models/carteModel"); // NOUVEAU
const generateToken = require("../utils/generateToken");
const genererNumero = require("../utils/genererNumero"); // NOUVEAU

// Inscription : POST /api/auth/register
const register = async (req, res) => {
  try {
    const { nom, email, password } = req.body;

    // 1. Vérifier les champs
    if (!nom || !email || !password) {
      return res.status(400).json({ message: "Nom, email et mot de passe sont obligatoires" });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: "Le mot de passe doit avoir au moins 6 caractères" });
    }

    // 2. Vérifier que l'email est libre
    const emailNormalise = String(email).toLowerCase().trim();
    const existe = await User.findOne({ email: emailNormalise });
    if (existe) {
      return res.status(409).json({ message: "Cet email est déjà utilisé" });
    }

    // 3. Hacher le mot de passe
    const hash = await bcrypt.hash(String(password), 10);

    // 4. Créer l'utilisateur (le rôle est toujours "membre")
    const user = await User.create({ nom, email: emailNormalise, password: hash });

    // 4 bis. Créer sa carte de membre (relation 1:1) — NOUVEAU
    await Carte.create({ numero: genererNumero(user._id), membre: user._id });

    // 5. Répondre avec un token, sans le mot de passe
    res.status(201).json({
      _id: user._id,
      nom: user.nom,
      email: user.email,
      role: user.role,
      token: generateToken(user)
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// Connexion : POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe sont obligatoires" });
    }

    // 1. Chercher l'utilisateur, avec son mot de passe haché
    const emailNormalise = String(email).toLowerCase().trim();
    const user = await User.findOne({ email: emailNormalise }).select("+password");

    // 2. Comparer les mots de passe
    if (!user || !(await bcrypt.compare(String(password), user.password))) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    // 3. Répondre avec un token
    res.status(200).json({
      _id: user._id,
      nom: user.nom,
      email: user.email,
      role: user.role,
      token: generateToken(user)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Mon profil : GET /api/auth/me (route protégée)
const getMe = (req, res) => {
  res.status(200).json(req.user);
};

module.exports = { register, login, getMe };