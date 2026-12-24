import { useEffect, useState } from "react";
import api from "../api/api";
import HeroDecor from "../components/HeroDecor";
import EventCard from "../components/EventCard";

function Accueil() {
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");

  // Charger les événements quand la catégorie change
  useEffect(() => {
    const charger = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = categorie === "Toutes" ? {} : { categorie };
        const res = await api.get("/evenements", { params });
        setEvenements(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Impossible de charger les événements");
      } finally {
        setLoading(false);
      }
    };
    charger();
  }, [categorie]);

  // Filtrer par mot-clé, sans rappeler l'API
  const mot = recherche.trim().toLowerCase();
  const affiches = evenements.filter((e) =>
    (e.titre + " " + e.description).toLowerCase().includes(mot)
  );

  // Les événements dont la date n'est pas encore passée
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);
  const aVenir = affiches.filter((e) => new Date(e.date) >= aujourdhui).length;

  return (
    <>
      <section className="hero">
        <HeroDecor />
        <div className="hero-contenu">
          <h1>
            Ton club étudiant,<br />
            <span>toujours en orbite.</span>
          </h1>
          <p>Découvre les événements, inscris-toi aux ateliers et partage ton avis avec les autres membres.</p>

          <form className="recherche" onSubmit={(e) => e.preventDefault()}>
            <div className="champ">
              <label htmlFor="recherche">Événement</label>
              <input
                id="recherche"
                type="text"
                placeholder="Hackathon, tournoi, cinéma…"
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
              />
            </div>
            <div className="champ petit">
              <label htmlFor="categorie">Catégorie</label>
              <select id="categorie" value={categorie} onChange={(e) => setCategorie(e.target.value)}>
                <option value="Toutes">Toutes</option>
                <option value="Tech">Tech</option>
                <option value="Culture">Culture</option>
                <option value="Sport">Sport</option>
              </select>
            </div>
            <a href="#evenements" className="btn">Rechercher →</a>
          </form>
        </div>
      </section>

      <section id="evenements" className="section">
        <div className="conteneur">
          <div className="entete-liste">
            <div className="titre">
              <h2>
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M15 14l1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2-1.5-1.4 2-.3z" />
                </svg>
                Prochains événements
              </h2>
              {!loading && (
                <span className="compteur">
                  {aVenir} événement{aVenir > 1 ? "s" : ""} à venir
                </span>
              )}
            </div>

            <div className="filtres" role="group" aria-label="Filtrer par catégorie">
              {["Toutes", "Tech", "Culture", "Sport"].map((c) => (
                <button key={c} type="button" aria-pressed={categorie === c} onClick={() => setCategorie(c)}>
                  {c === "Toutes" ? "Tout" : c}
                </button>
              ))}
            </div>
          </div>

          {loading && <p className="message">Chargement…</p>}
          {error && <p className="message erreur">{error}</p>}
          {!loading && !error && affiches.length === 0 && (
            <p className="message">Aucun événement trouvé.</p>
          )}

          <div className="grille">
            {affiches.map((e, i) => (
              <EventCard key={e._id} evenement={e} vedette={i === 0} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Accueil;