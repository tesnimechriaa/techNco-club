import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../api/api";
import EventCard from "../components/EventCard";

function Profil() {
  const user = useSelector((state) => state.auth.user);
  const [carte, setCarte] = useState(null);
  const [mesEvenements, setMesEvenements] = useState([]);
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

        // 2. Ma carte (404 si je n'en ai pas encore)
        try {
          const resCarte = await api.get("/cartes/me");
          setCarte(resCarte.data);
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
  if (error) return <p className="message erreur">{error}</p>;

  return (
    <section className="section">
      <div className="conteneur">
        <h1 className="titre-section" style={{ marginBottom: 28 }}>Mon espace</h1>

        <div className="deux-colonnes">
          <div>
            {carte ? (
              <div className="carte-membre">
                <div>
                  <strong>Tech'N'Co</strong> · Carte de membre
                </div>
                <div className="numero">{carte.numero}</div>
                <div>
                  <div className="nom">{carte.membre.nom}</div>
                  Membre depuis le {new Date(carte.dateAdhesion).toLocaleDateString("fr-FR")}
                </div>
              </div>
            ) : (
              <p className="message">Tu n'as pas encore de carte. Le bureau du club peut t'en créer une.</p>
            )}
          </div>

          <div className="bloc">
            <h2>Mes informations</h2>
            <ul className="liste">
              <li><strong>Nom :</strong> {user.nom}</li>
              <li><strong>Email :</strong> {user.email}</li>
              <li><strong>Rôle :</strong> {user.role === "admin" ? "Administrateur" : "Membre"}</li>
            </ul>
          </div>
        </div>

        <h2 className="titre-section" style={{ margin: "56px 0 24px", fontSize: 36 }}>
          Mes événements ({mesEvenements.length})
        </h2>
        {mesEvenements.length === 0 ? (
          <p className="message">Tu n'es inscrit à aucun événement pour le moment.</p>
        ) : (
          <div className="grille">
            {mesEvenements.map((e) => (
              <EventCard key={e._id} evenement={e} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Profil;