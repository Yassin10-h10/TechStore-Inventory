function Accueil({ produits, supprimer, modifier }) {
  const stock = produits.reduce((total, produit) => total + Number(produit.quantite || 0), 0);
  const categories = new Set(produits.map((produit) => produit.categorie)).size;

  return (
    <main className="dashboard">
      <header className="page-header">
        <p className="eyebrow">GESTION DU STOCK</p>
        <h1>Tableau de bord</h1>
        <p className="subtitle">Suivez et gérez les produits de votre boutique.</p>
      </header>
      <div className="stats">
        <div className="stat"><span>Produits</span><strong>{produits.length}</strong></div>
        <div className="stat"><span>Unités en stock</span><strong>{stock}</strong></div>
        <div className="stat"><span>Catégories</span><strong>{categories}</strong></div>
      </div>
      <div className="panel">
        <div className="panel-heading"><h2>Liste des produits</h2><span className="count">{produits.length} articles</span></div>
        {produits.length === 0 ? <p className="empty">Aucun produit disponible.</p> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Nom</th><th>Catégorie</th><th>Prix</th><th>Quantité</th><th>Actions</th></tr></thead>
              <tbody>{produits.map((produit) => (
                <tr key={produit.id}>
                  <td className="muted">{produit.id}</td>
                  <td className="product-name">{produit.nom}</td>
                  <td><span className="category">{produit.categorie}</span></td>
                  <td>{produit.prix} DH</td><td>{produit.quantite}</td>
                  <td><div className="actions">
                    <button onClick={() => modifier(produit)}>Modifier</button>
                    <button className="danger" onClick={() => {
                      if (window.confirm("Supprimer ce produit ?")) supprimer(produit.id);
                    }}>Supprimer</button>
                  </div></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}

export default Accueil;
