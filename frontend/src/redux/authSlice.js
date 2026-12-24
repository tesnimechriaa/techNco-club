import { createSlice } from "@reduxjs/toolkit";

// Au démarrage, on relit la session sauvegardée (si elle existe)
const lireSession = () => {
  try {
    return JSON.parse(localStorage.getItem("Tech'N'Co_user")) || null;
  } catch {
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: { user: lireSession() },
  reducers: {
    // Après login ou register : on garde l'utilisateur et son token
    setCredentials: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("Tech'N'Co_user", JSON.stringify(action.payload));
    },
    // Déconnexion : on efface tout
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("Tech'N'Co_user");
    }
  }
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;