import { useEffect, useState } from "react";

function Modifier({ produit, enregistrer }) {
  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState("Informatique");
  const [prix, setPrix] = useState("");
  const [quantite, setQuantite] = useState("");

  useEffect(() => {
    if (produit) {
      setNom(produit.nom);
      setCategorie(produit.categorie);
      setPrix(String(produit.prix));
      setQuantite(String(produit.quantite));
    }
  }, [produit]);

  function envoyer(event) {
    event.preventDefault();

    if (nom.trim() === "" || Number(prix) <= 0 || Number(quantite) < 0) {
      alert("Vérifie le nom, le prix et la quantité.");
      return;
    }

    enregistrer({
      id: produit.id,
      nom: nom.trim(),
      categorie,
      prix: Number(prix),
      quantite: Number(quantite),
    });
  }

  if (!produit) {
    return <section><p>Choisis un produit depuis l’accueil.</p></section>;
  }

  return (
    <section>
      <h2>Modifier un produit</h2>

      <form onSubmit={envoyer}>
        <p>
          <label>Nom :</label>
          <input
            value={nom}
            onChange={(event) => setNom(event.target.value)}
            required
          />
        </p>

        <p>
          <label>Catégorie :</label>
          <select
            value={categorie}
            onChange={(event) => setCategorie(event.target.value)}
          >
            <option>Informatique</option>
            <option>Accessoires</option>
            <option>Téléphonie</option>
            <option>Autre</option>
          </select>
        </p>

        <p>
          <label>Prix (DH) :</label>
          <input
            type="number"
            value={prix}
            onChange={(event) => setPrix(event.target.value)}
            required
          />
        </p>

        <p>
          <label>Quantité :</label>
          <input
            type="number"
            value={quantite}
            onChange={(event) => setQuantite(event.target.value)}
            required
          />
        </p>

        <button type="submit">Enregistrer les modifications</button>
      </form>
    </section>
  );
}

export default Modifier;