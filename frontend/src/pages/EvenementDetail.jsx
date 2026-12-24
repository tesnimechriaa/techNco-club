import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../api/api";
import { imageEvenement } from "../utils/imageEvenement";

function EvenementDetail() {
  const { id } = useParams();
  const user = useSelector((state) => state.auth.user);

  const [evenement, setEvenement] = useState(null);
  const [ateliers, setAteliers] = useState([]);
  const [avis, setAvis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [nouvelAvis, setNouvelAvis] = useState({ note: 5, commentaire: "" });

  // Charger l'événement, ses ateliers et ses avis en même temps
  useEffect(() => {
    const charger = async () => {
      try {
        const [resEv, resAt, resAv] = await Promise.all([
          api.get(`/evenements/${id}`),
          api.get("/ateliers", { params: { evenement: id } }),
          api.get("/avis", { params: { evenement: id } })
        ]);
        setEvenement(resEv.data);
        setAteliers(resAt.data);
        setAvis(resAv.data);
      } catch (err) {
        setError(err.response?.data?.message || "Événement introuvable");
      } finally {
        setLoading(false);
      }
    };
    charger();
  }, [id]);

  if (loading) return <p className="message">Chargement…</p>;
  if (error) return <p className="message erreur">{error}</p>;

  // Valeurs calculées à partir de l'état
  const estInscrit = user && evenement.participants.some((p) => p._id === user._id);
  const aDejaNote = user && avis.some((a) => a.membre?._id === user._id);

  // S'inscrire ou se désinscrire
  const basculerInscription = async () => {
    setMessage(null);
    try {
      const res = estInscrit
        ? await api.delete(`/evenements/${id}/inscription`)
        : await api.post(`/evenements/${id}/inscription`);
      setEvenement(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Action impossible");
    }
  };

  // Envoyer un avis
  const envoyerAvis = async (e) => {
    e.preventDefault();
    setMessage(null);
    try {
      const res = await api.post("/avis", {
        note: Number(nouvelAvis.note),
        commentaire: nouvelAvis.commentaire,
        evenement: id
      });
      setAvis([{ ...res.data, membre: { _id: user._id, nom: user.nom } }, ...avis]);
      setNouvelAvis({ note: 5, commentaire: "" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Avis impossible");
    }
  };

  // Supprimer un avis
  const supprimerAvis = async (avisId) => {
    try {
      await api.delete(`/avis/${avisId}`);
      setAvis(avis.filter((a) => a._id !== avisId));
    } catch (err) {
      setMessage(err.response?.data?.message || "Suppression impossible");
    }
  };

  const date = new Date(evenement.date).toLocaleDateString("fr-FR", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });

  return (
    <>
      <section className="detail-photo">
        <img src={imageEvenement(evenement)} alt="" />
        <div className="voile" />
        <div className="conteneur">
          <Link to="/" className="retour">← Tous les événements</Link>
          <h1>{evenement.titre}</h1>
          <p>{evenement.description}</p>
          <div className="infos">
            <span>{date}</span>
            <span>{evenement.lieu}</span>
            <span>{evenement.categorie}</span>
          </div>
          <div style={{ marginTop: 28 }}>
            {user ? (
              <button type="button" className={estInscrit ? "btn btn-clair" : "btn btn-ambre"} onClick={basculerInscription}>
                {estInscrit ? "Se désinscrire" : "S'inscrire"}
              </button>
            ) : (
              <Link to="/connexion" className="btn btn-ambre">Connecte-toi pour t'inscrire</Link>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="conteneur">
          {message && <p className="message erreur">{message}</p>}

          <div className="deux-colonnes">
            <div className="bloc">
              <h2>Ateliers</h2>
              {ateliers.length === 0 ? (
                <p>Aucun atelier pour le moment.</p>
              ) : (
                <ul className="liste">
                  {ateliers.map((a) => (
                    <li key={a._id}>
                      <strong>{a.titre}</strong>
                      <br />
                      Animé par {a.animateur}, {a.duree} minutes
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bloc">
              <h2>Participants ({evenement.participants.length})</h2>
              {evenement.participants.length === 0 ? (
                <p>Sois la première personne à t'inscrire !</p>
              ) : (
                <ul className="liste">
                  {evenement.participants.map((p) => (
                    <li key={p._id}>{p.nom}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="bloc" style={{ marginTop: 32 }}>
            <h2>Avis ({avis.length})</h2>

            {estInscrit && !aDejaNote && (
              <form className="formulaire" onSubmit={envoyerAvis} style={{ marginBottom: 24 }}>
                <div>
                  <label htmlFor="note">Ta note</label>
                  <select id="note" value={nouvelAvis.note} onChange={(e) => setNouvelAvis({ ...nouvelAvis, note: e.target.value })}>
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>{n} / 5</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="commentaire">Ton commentaire</label>
                  <textarea
                    id="commentaire"
                    maxLength={300}
                    value={nouvelAvis.commentaire}
                    onChange={(e) => setNouvelAvis({ ...nouvelAvis, commentaire: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn">Publier mon avis</button>
              </form>
            )}

            {avis.length === 0 ? (
              <p>Aucun avis pour le moment.</p>
            ) : (
              <ul className="liste">
                {avis.map((a) => (
                  <li key={a._id}>
                    <div className="ligne">
                      <span>
                        <strong>{a.membre?.nom}</strong>{" "}
                        <span className="etoiles" aria-label={`${a.note} sur 5`}>
                          {"★".repeat(a.note)}{"☆".repeat(5 - a.note)}
                        </span>
                      </span>
                      {user && (a.membre?._id === user._id || user.role === "admin") && (
                        <button type="button" className="btn btn-danger" onClick={() => supprimerAvis(a._id)}>
                          Supprimer
                        </button>
                      )}
                    </div>
                    {a.commentaire && <p style={{ margin: "8px 0 0" }}>{a.commentaire}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default EvenementDetail;