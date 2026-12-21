import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="section">
      <div className="conteneur">
        <h1 className="titre-section">Page introuvable</h1>
        <p>Cette page n'existe pas, ou elle a été déplacée.</p>
        <button type="button" className="btn" onClick={() => navigate(-1)}>← Retour</button>
      </div>
    </section>
  );
}

export default NotFound;