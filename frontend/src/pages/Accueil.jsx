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
          <div className="entete-section">
            <h2 className="titre-section">Prochains événements</h2>
            {!loading && <p>{affiches.length} événement{affiches.length > 1 ? "s" : ""}</p>}
          </div>

          {loading && <p className="message">Chargement…</p>}
          {error && <p className="message erreur">{error}</p>}
          {!loading && !error && affiches.length === 0 && (
            <p className="message">Aucun événement trouvé.</p>
          )}

          <div className="grille">
            {affiches.map((e) => (
              <EventCard key={e._id} evenement={e} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Accueil;