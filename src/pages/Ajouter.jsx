import { useState } from "react";


function Ajouter({ ajouter }) {
  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState("Informatique");
  const [prix, setPrix] = useState("");
  const [quantite, setQuantite] = useState("");
  const [message, setMessage] = useState("");


  async function envoyer(event) {
    event.preventDefault();

    const prixNombre = Number(prix);
    const quantiteNombre = Number(quantite);

    if (nom.trim() === "" || prixNombre <= 0 || quantiteNombre < 0) {
      setMessage("Vérifie le nom, le prix et la quantité.");
      return;
    }

    const succes = await ajouter({
      nom: nom.trim(),
      categorie,
      prix: prixNombre,
      quantite: quantiteNombre,
    });

    if (!succes) return;
    setNom("");
    setCategorie("Informatique");
    setPrix("");
    setQuantite("");
    setMessage("Produit ajouté avec succès.");
  }

  return (
    <section>
      <h2>Ajouter un produit</h2>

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
            min="0"
            step="1"
            value={quantite}
            onChange={(event) => setQuantite(event.target.value)}
            required
          />
        </p>

        <button type="submit">Ajouter le produit</button>
      </form>

      {message && <p>{message}</p>}
    </section>
  );
}

export default Ajouter;

