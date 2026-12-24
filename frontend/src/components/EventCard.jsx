import { Link } from "react-router-dom";
import { initiales } from "../utils/initiales";

// Le dégradé du bandeau et l'icône de chaque catégorie
const styles = {
  Tech: { fond: "linear-gradient(135deg, #3a1d14, #b8431c 70%, #e8762f)", icone: "M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" },
  Culture: { fond: "linear-gradient(135deg, #3a2a12, #9a5a00 70%, #d69a2c)", icone: "M4 6h16v12H4zM8 6v12M16 6v12M4 10h4M4 14h4M16 10h4M16 14h4" },
  Sport: { fond: "linear-gradient(135deg, #6b2c24, #a2442e 70%, #c9583a)", icone: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7l4 3-1.5 4.5h-5L8 10zM12 3v4M16 10l4.5-1M8 10L3.5 9M14.5 14.5l2.5 4M9.5 14.5L7 18.5" }
};

// Couleurs des pastilles de participants
const teintes = ["#e8502a", "#b86e00", "#2f6f73", "#6b4fa0"];

const Icone = ({ d, taille = 18 }) => (
  <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

function EventCard({ evenement, vedette = false }) {
  const { _id, titre, description, categorie, date, lieu, participants } = evenement;
  const style = styles[categorie];
  const d = new Date(date);
  const nb = participants.length;

  return (
    <article className={vedette ? "carte-evt vedette" : "carte-evt"}>
      <div className="evt-bandeau" style={{ background: style.fond }}>
        <span className="evt-jour">{d.toLocaleDateString("fr-FR", { day: "2-digit" })}</span>
        <div className="evt-mois">
          <strong>{d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}</strong>
          <span className="evt-cat"><Icone d={style.icone} taille={16} /> {categorie}</span>
        </div>
      </div>

      <div className="evt-corps">
        <h3>{titre}</h3>
        <p>{description}</p>
        <span className="evt-lieu">
          <Icone d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
          {lieu}
        </span>

        <div className="evt-pied">
          <span className="evt-participants">
            <Icone d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-4-6.3" />
            {nb} participant{nb > 1 ? "s" : ""}
            {nb > 0 && (
              <span className="avatars" aria-hidden="true">
                {participants.slice(0, 3).map((p, i) => (
                  <span key={p._id} style={{ background: teintes[i % teintes.length] }}>{initiales(p.nom)}</span>
                ))}
                {nb > 3 && <span style={{ background: "#555" }}>+{nb - 3}</span>}
              </span>
            )}
          </span>
          <Link to={`/evenements/${_id}`} className="btn-details">
            Voir les détails <Icone d="M9 6l6 6-6 6" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EventCard;