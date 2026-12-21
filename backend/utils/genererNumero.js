// Numéro de carte : NJ-2026-1A2B3C (année + fin de l'id du membre)
const genererNumero = (userId) => {
  const annee = new Date().getFullYear();
  const fin = String(userId).slice(-6).toUpperCase();
  return `NJ-${annee}-${fin}`;
};

module.exports = genererNumero;