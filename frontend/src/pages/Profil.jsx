import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../api/api";
import { initiales } from "../utils/initiales";

const couleurs = { Tech: "#c8401f", Culture: "#9a5a00", Sport: "#6b2c24" };

function Profil() {
  const user = useSelector((state) => state.auth.user);
  const [mesEvenements, setMesEvenements] = useState([]);
  const [numero, setNumero] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const charger = async () => {
      try {
        // 1. Les événements, puis on garde ceux où je suis inscrit
        const resEv = await api.get("/evenements");
        setMesEvenements(
          resEv.data.filter((e) => e.participants.some((p) => p._id === user._id))
        );

        // 2. Mon numéro de membre (404 si je n'ai pas de carte)
        try {
          const resCarte = await api.get("/cartes/me");
          setNumero(resCarte.data.numero);
        } catch (err) {
          if (err.response?.status !== 404) throw err;
        }
      } catch (err) {
        setError(err.response?.data?.message || "Impossible de charger ton espace");
      } finally {
        setLoading(false);
      }
    };
    charger();
  }, [user._id]);

  if (loading) return <p className="message">Chargement…</p>;

  return (
    <section className="section page-espace">
      <div className="conteneur">
        <h1 className="titre-section">Mon espace</h1>
        {error && <p className="message erreur">{error}</p>}

        <div className="espace-grille">
          {/* Colonne de gauche : bienvenue et événements */}
          <div className="colonne">
            <div className="bienvenue">
              <h2>Ravi de vous revoir, {user.nom}</h2>
            </div>

            <div className="titre-ligne">
              <h2>Mes événements ({mesEvenements.length})</h2>
              <Link to="/" className="lien-orange">Voir tout</Link>
            </div>

            {mesEvenements.length === 0 ? (
              <p className="message">Tu n'es inscrit à aucun événement pour le moment.</p>
            ) : (
              <div className="mini-grille">
                {mesEvenements.map((e) => {
                  const d = new Date(e.date);
                  return (
                    <Link key={e._id} to={`/evenements/${e._id}`} className="mini-carte" style={{ background: couleurs[e.categorie] }}>
                      <div className="haut">
                        <span className="jour">{d.toLocaleDateString("fr-FR", { day: "2-digit" })}</span>
                        <span className="mois">
                          {d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
                          <br />
                          {e.categorie}
                        </span>
                      </div>
                      <h3>{e.titre}</h3>
                      <div className="bas">
                        <span className="lieu-txt">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          {e.lieu}
                        </span>
                        <span className="details">Détails ›</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Colonne de droite : mes informations */}
          <div className="bloc">
            <h2>Mes informations</h2>
            <div className="profil-tete">
              <span className="initiales grand" aria-hidden="true">{initiales(user.nom)}</span>
              <div>
                <strong>{user.nom}</strong>
                <span>{user.role === "admin" ? "Administrateur" : "Membre"}</span>
              </div>
            </div>
            <div className="liste">
              <div className="info-ligne"><strong>Nom :</strong> {user.nom}</div>
              <div className="info-ligne"><strong>Email :</strong> {user.email}</div>
              <div className="info-ligne"><strong>Rôle :</strong> {user.role === "admin" ? "Administrateur" : "Membre"}</div>
              {numero && <div className="info-ligne"><strong>N° de membre :</strong> {numero}</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profil;