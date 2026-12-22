import { useState } from "react";

function Recherche({ produits }) {
  const [word, setWord] = useState("");

  const resultats = produits.filter((p) =>
    p.nom.toLowerCase().includes(word.toLowerCase())
  );

  return (
    <section>
      <h2>Recherche</h2>

      <input
        type="text"
        placeholder="Chercher un produit..."
        value={word}
        onChange={(event) => setWord(event.target.value)}
      />

      <p>Nombre de résultats : {resultats.length}</p>

      {resultats.length === 0 ? (
        <p>Aucun produit trouvé.</p>
      ) : (
        resultats.map((p) => (
          <p key={p.id}>
            {p.nom} — {p.categorie} — {p.prix} DH — Quantité : {p.quantite}
          </p>
        ))
      )}
    </section>
  );
}

export default Recherche;