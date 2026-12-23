import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

const eventVide = { titre: "", description: "", categorie: "Tech", date: "", lieu: "" };
const atelierVide = { titre: "", animateur: "", duree: 60, evenement: "" };

function Admin() {
  const [evenements, setEvenements] = useState([]);
  const [nouvelEvent, setNouvelEvent] = useState(eventVide);
  const [nouvelAtelier, setNouvelAtelier] = useState(atelierVide);
  const [message, setMessage] = useState(null);
  const [erreur, setErreur] = useState(null);

  // Charger la liste au premier affichage
  useEffect(() => {
    api
      .get("/evenements")
      .then((res) => setEvenements(res.data))
      .catch(() => setErreur("Impossible de charger les événements"));
  }, []);

  const afficher = (texte) => {
    setErreur(null);
    setMessage(texte);
  };
  const echec = (err) => {
    setMessage(null);
    setErreur(err.response?.data?.message || "Action impossible");
  };

  // 1. Créer un événement
  const creerEvenement = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/evenements", nouvelEvent);
      const liste = [...evenements, res.data].sort((a, b) => new Date(a.date) - new Date(b.date));
      setEvenements(liste);
      setNouvelEvent(eventVide);
      afficher(`L'événement « ${res.data.titre} » est créé.`);
    } catch (err) {
      echec(err);
    }
  };

  // 2. Supprimer un événement
  const supprimerEvenement = async (ev) => {
    if (!window.confirm(`Supprimer « ${ev.titre} », ses ateliers et ses avis ?`)) return;
    try {
      await api.delete(`/evenements/${ev._id}`);
      setEvenements(evenements.filter((x) => x._id !== ev._id));
      afficher(`L'événement « ${ev.titre} » est supprimé.`);
    } catch (err) {
      echec(err);
    }
  };

  // 3. Ajouter un atelier
  const creerAtelier = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/ateliers", { ...nouvelAtelier, duree: Number(nouvelAtelier.duree) });
      setNouvelAtelier(atelierVide);
      afficher(`L'atelier « ${res.data.titre} » est ajouté.`);
    } catch (err) {
      echec(err);
    }
  };

  const changerEvent = (e) => setNouvelEvent({ ...nouvelEvent, [e.target.name]: e.target.value });
  const changerAtelier = (e) => setNouvelAtelier({ ...nouvelAtelier, [e.target.name]: e.target.value });

  return (
    <section className="section">
      <div className="conteneur">
        <h1 className="titre-section" style={{ marginBottom: 12 }}>Administration</h1>
        <p style={{ marginTop: 0, color: "var(--gris)" }}>Gère les événements et les ateliers du club.</p>

        {message && <p className="message">{message}</p>}
        {erreur && <p className="message erreur">{erreur}</p>}

        <div className="deux-colonnes" style={{ marginTop: 24 }}>
          {/* Formulaire : nouvel événement */}
          <form className="bloc formulaire" onSubmit={creerEvenement}>
            <h2>Nouvel événement</h2>
            <div>
              <label htmlFor="titre">Titre</label>
              <input id="titre" name="titre" value={nouvelEvent.titre} onChange={changerEvent} required />
            </div>
            <div>
              <label htmlFor="description">Description</label>
              <textarea id="description" name="description" value={nouvelEvent.description} onChange={changerEvent} required />
            </div>
            <div>
              <label htmlFor="categorie">Catégorie</label>
              <select id="categorie" name="categorie" value={nouvelEvent.categorie} onChange={changerEvent}>
                <option value="Tech">Tech</option>
                <option value="Culture">Culture</option>
                <option value="Sport">Sport</option>
              </select>
            </div>
            <div>
              <label htmlFor="date">Date</label>
              <input id="date" name="date" type="date" value={nouvelEvent.date} onChange={changerEvent} required />
            </div>
            <div>
              <label htmlFor="lieu">Lieu</label>
              <input id="lieu" name="lieu" value={nouvelEvent.lieu} onChange={changerEvent} required />
            </div>
            <button type="submit" className="btn">Créer l'événement</button>
          </form>

          {/* Formulaire : nouvel atelier */}
          <form className="bloc formulaire" onSubmit={creerAtelier}>
            <h2>Nouvel atelier</h2>
            <div>
              <label htmlFor="evenement">Pour l'événement</label>
              <select id="evenement" name="evenement" value={nouvelAtelier.evenement} onChange={changerAtelier} required>
                <option value="">Choisir…</option>
                {evenements.map((ev) => (
                  <option key={ev._id} value={ev._id}>{ev.titre}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="titreAtelier">Titre de l'atelier</label>
              <input id="titreAtelier" name="titre" value={nouvelAtelier.titre} onChange={changerAtelier} required />
            </div>
            <div>
              <label htmlFor="animateur">Animateur</label>
              <input id="animateur" name="animateur" value={nouvelAtelier.animateur} onChange={changerAtelier} required />
            </div>
            <div>
              <label htmlFor="duree">Durée (minutes)</label>
              <input id="duree" name="duree" type="number" min="15" value={nouvelAtelier.duree} onChange={changerAtelier} />
            </div>
            <button type="submit" className="btn">Ajouter l'atelier</button>
          </form>
        </div>

        {/* Liste des événements */}
        <div className="bloc" style={{ marginTop: 32 }}>
          <h2>Événements ({evenements.length})</h2>
          <ul className="liste">
            {evenements.map((ev) => (
              <li key={ev._id} className="ligne">
                <span>
                  <strong>{ev.titre}</strong> · {ev.categorie} ·{" "}
                  {new Date(ev.date).toLocaleDateString("fr-FR")} · {ev.participants.length} inscrit(s)
                </span>
                <span style={{ display: "flex", gap: 8 }}>
                  <Link to={`/evenements/${ev._id}`} className="btn btn-clair">Voir</Link>
                  <button type="button" className="btn btn-danger" onClick={() => supprimerEvenement(ev)}>
                    Supprimer
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Admin;