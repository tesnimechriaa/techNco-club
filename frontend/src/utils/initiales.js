// Les initiales d'un nom : "Admin Nejma" devient "AN"
export const initiales = (nom = "") =>
  nom.split(" ").filter(Boolean).map((mot) => mot[0]).join("").slice(0, 2).toUpperCase();