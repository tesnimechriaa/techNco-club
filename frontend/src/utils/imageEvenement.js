import tech from "../assets/evenements/tech.jpg";
import sport from "../assets/evenements/sport.jpg";
import cinema from "../assets/evenements/cinema.jpg";
import culture from "../assets/evenements/culture.jpg";

// Des mots-clés dans le titre choisissent la photo
const motsCles = [
  { mots: ["cinéma", "cinema", "film", "projection"], image: cinema },
  { mots: ["foot", "match", "tournoi", "basket", "volley", "course", "randonnée", "sport"], image: sport },
  { mots: ["hackathon", "code", "react", "web", "ia", "robot", "informatique", "tech"], image: tech },
  { mots: ["théâtre", "musique", "concert", "lecture", "art", "exposition"], image: culture }
];

// Sinon, la catégorie décide
const parCategorie = { Tech: tech, Sport: sport, Culture: culture };

export const imageEvenement = (evenement) => {
  // On découpe le titre en mots : "Atelier de l'IA" devient ["atelier", "de", "l", "ia"]
  const motsDuTitre = evenement.titre.toLowerCase().split(/[^a-zà-ÿ0-9]+/);
  // Un mot du titre qui COMMENCE par un mot-clé suffit ("football" commence par "foot")
  const trouve = motsCles.find((groupe) =>
    groupe.mots.some((cle) => motsDuTitre.some((mot) => mot.startsWith(cle)))
  );
  return trouve ? trouve.image : parCategorie[evenement.categorie] || culture;
};