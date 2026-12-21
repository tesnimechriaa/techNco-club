import { useEffect, useState } from "react";
import api from "./api/api";

function App() {
  const [evenements, setEvenements] = useState([]);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    api
      .get("/evenements")
      .then((res) => setEvenements(res.data))
      .catch((err) => setErreur(err.message));
  }, []);

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Test de l'API Nejma</h1>
      {erreur && <p style={{ color: "red" }}>Erreur : {erreur}</p>}
      <ul>
        {evenements.map((e) => (
          <li key={e._id}>
            {e.titre} ({e.categorie}) : {e.participants.length} participants
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;