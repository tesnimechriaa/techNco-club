import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import api from "../api/api";
import { setCredentials } from "../redux/authSlice";

function Connexion() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Un seul gestionnaire pour tous les champs
  const changer = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const envoyer = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.post("/auth/login", form);
      dispatch(setCredentials(res.data));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Connexion impossible");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-form">
      <div className="boite">
        <h1>Connexion</h1>
        <p>Content de te revoir au club.</p>

        {error && <p className="message erreur">{error}</p>}

        <form className="formulaire" onSubmit={envoyer}>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={changer} required />
          </div>
          <div>
            <label htmlFor="password">Mot de passe</label>
            <input id="password" name="password" type="password" value={form.password} onChange={changer} required />
          </div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <p className="lien-bas">
          Pas encore membre ? <Link to="/inscription">Adhérer au club</Link>
        </p>
      </div>
    </section>
  );
}

export default Connexion;