import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import api from "../api/api";
import { setCredentials } from "../redux/authSlice";

function Inscription() {
  const [form, setForm] = useState({ nom: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const changer = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const envoyer = async (e) => {
    e.preventDefault();
    setError(null);

    // Vérification côté client, avant d'appeler l'API
    if (form.password.length < 6) {
      setError("Le mot de passe doit avoir au moins 6 caractères");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/register", form);
      dispatch(setCredentials(res.data));
      navigate("/profil");
    } catch (err) {
      setError(err.response?.data?.message || "Inscription impossible");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-form">
      <div className="boite">
        <h1>Adhérer à Tech'N'Co</h1>
        <p>Crée ton compte et reçois ta carte de membre.</p>

        {error && <p className="message erreur">{error}</p>}

        <form className="formulaire" onSubmit={envoyer}>
          <div>
            <label htmlFor="nom">Nom</label>
            <input id="nom" name="nom" type="text" value={form.nom} onChange={changer} required />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={changer} required />
          </div>
          <div>
            <label htmlFor="password">Mot de passe (6 caractères minimum)</label>
            <input id="password" name="password" type="password" value={form.password} onChange={changer} required />
          </div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Création…" : "Créer mon compte"}
          </button>
        </form>

        <p className="lien-bas">
          Déjà membre ? <Link to="/connexion">Se connecter</Link>
        </p>
      </div>
    </section>
  );
}

export default Inscription;