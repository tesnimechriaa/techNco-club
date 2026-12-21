import { Link } from "react-router-dom";

// Une couleur par catégorie
const couleurs = {
  Tech: { fond: "#e8502a", texte: "#0b0c10" },
  Culture: { fond: "#ffb84d", texte: "#0b0c10" },
  Sport: { fond: "#5a2a24", texte: "#ffffff" }
};

function EventCard({ evenement }) {
  const { _id, titre, description, categorie, date, lieu, participants } = evenement;
  const couleur = couleurs[categorie];
  const d = new Date(date);

  return (
    <article className="carte">
      <div className="carte-date" style={{ background: couleur.fond, color: couleur.texte }}>
        <span className="jour">{d.toLocaleDateString("fr-FR", { day: "2-digit" })}</span>
        <span className="mois">
          {d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
          <br />
          {categorie}
        </span>
      </div>
      <div className="carte-corps">
        <h3>{titre}</h3>
        <p>{description}</p>
        <p><strong>Lieu :</strong> {lieu}</p>
        <div className="carte-pied">
          <span>{participants.length} participant{participants.length > 1 ? "s" : ""}</span>
          <Link to={`/evenements/${_id}`} className="btn">Voir</Link>
        </div>
      </div>
    </article>
  );
}

export default EventCard;