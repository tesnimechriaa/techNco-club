// Le décor animé du haut de la page d'accueil (purement visuel)
const nuage = "M30 70a24 24 0 0 1 6-47 40 40 0 0 1 74-6 32 32 0 0 1 56 10 26 26 0 0 1 60 14 15 15 0 0 1 0 29z";
const feuilles =
  "M-2 0q-44-26-66 18 34-20 66-18zM-2 0q-30-46-68-22 38 0 68 22zM2 0q44-26 66 18-34-20-66-18zM2 0q30-46 68-22-38 0-68 22z";

function Palmier({ x, haut, duree }) {
  return (
    <g className="balance" style={{ transformOrigin: `${x}px 262px`, animationDuration: duree }}>
      <path d={`M${x - 4} 264q12-${haut / 2} -2-${haut}h9q15 ${haut / 2} 7 ${haut}z`} fill="#5a2a24" />
      <path d={feuilles} transform={`translate(${x + 1} ${264 - haut})`} fill="#5a2a24" />
    </g>
  );
}

function Etudiant({ x, delai }) {
  return (
    <g className="saute" style={{ animationDelay: delai }}>
      <path d={`M${x - 16} 350v-72q0-14 14-14h14q14 0 14 14v72`} />
      <path d={`M${x - 14} 274l-20-36M${x + 24} 274l22-34`} />
      <path d={`M${x - 8} 270h26v80h-26z`} fill="#1b1012" />
      <circle cx={x + 5} cy="238" r="9" fill="#1b1012" />
    </g>
  );
}

function HeroDecor() {
  return (
    <>
      <div className="decor rayons" aria-hidden="true">
        <div className="disque" />
        <div className="halo" />
        <div className="soleil" />
      </div>

      <svg className="decor nuage" style={{ top: 90 }} width="260" height="80" viewBox="0 0 260 80" aria-hidden="true">
        <path d={nuage} fill="#fff" opacity=".8" />
      </svg>
      <svg className="decor nuage lent" style={{ top: 330 }} width="180" height="56" viewBox="0 0 260 80" aria-hidden="true">
        <path d={nuage} fill="#fff" opacity=".7" />
      </svg>

      <svg className="decor" style={{ left: "12%", top: 150 }} width="120" height="50" viewBox="0 0 120 50" fill="none" stroke="#6b5449" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
        <path className="aile" d="M6 20q9-11 17 0q9-11 17 0" />
        <path className="aile" style={{ animationDuration: ".9s" }} d="M50 38q7-9 13 0q7-9 13 0" />
        <path className="aile" style={{ animationDuration: "1.3s" }} d="M84 14q7-9 13 0q7-9 13 0" />
      </svg>

      <svg className="decor avion" width="86" height="52" viewBox="0 0 86 52" aria-hidden="true">
        <path d="M2 24L84 4 40 48 32 32z" fill="#fff" />
        <path d="M84 4L32 32l8 16z" fill="#f0b98a" />
      </svg>

      <svg className="decor paysage" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 150Q200 70 420 140T860 130T1200 110T1440 150V320H0z" fill="#f3c3a0" />
        <path d="M0 200h90v-34h70v20h80v-46h64v60h70v-28h90v28h976v120H0z" fill="#dc9d85" />
        <path d="M1010 200v-60h90v-30h70v44h110v-26h80v30h80v42z" fill="#dc9d85" />
        {/* L'école */}
        <path d="M480 250V150h480v100z" fill="#b9614a" />
        <path d="M620 250V112l100-50 100 50v138z" fill="#d9876a" />
        <path d="M605 118l115-58 115 58v-14L720 44 605 104z" fill="#7d3b30" />
        <path d="M692 250v-52a28 28 0 0 1 56 0v52z" fill="#4a211d" />
        <circle cx="720" cy="126" r="19" fill="#ffe3a8" />
        <path d="M506 176h26v34h-26zM552 176h26v34h-26zM844 176h26v34h-26zM890 176h26v34h-26z" fill="#ffe3a8" />
        <g className="balance" style={{ transformOrigin: "720px 44px", animationDuration: "3s" }}>
          <path d="M720 46V6" stroke="#4a211d" strokeWidth="4" />
          <path d="M722 7q18-7 32 1t26-1v20q-12 8-26 1t-32 1z" fill="#e8502a" />
        </g>
        {/* Guirlandes */}
        <path d="M330 150Q480 240 625 118M815 118Q960 240 1110 150" fill="none" stroke="#7d3b30" strokeWidth="2" />
        <path d="M368 170l20 9-14 15zM468 192l20-3-9 19zM858 151l17 13-18 8zM952 189l20 3-11 16z" fill="#e8502a" />
        <path d="M330 150v110M1110 150v110" stroke="#4a211d" strokeWidth="5" />
        <path d="M0 252Q360 228 720 244T1440 240V320H0z" fill="#8a4335" />
        <Palmier x={250} haut={110} duree="4.5s" />
        <Palmier x={1240} haut={130} duree="5.5s" />
        <g fill="none" stroke="#1b1012" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
          <Etudiant x={610} delai="0s" />
          <Etudiant x={706} delai="-.6s" />
          <Etudiant x={806} delai="-1s" />
        </g>
      </svg>
    </>
  );
}

export default HeroDecor;