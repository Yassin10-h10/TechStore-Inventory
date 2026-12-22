import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Ajouter from "./pages/Ajouter";
import Modifier from "./pages/Modifier";
import Recherche from "./pages/Recherche";
import "./App.css";

import { api, requete, chargerProduits, estLocal } from "./produits";
function Contenu() {
  const [produits, setProduits] = useState([]);
  const [choisi, setChoisi] = useState(null);
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(true);
  const [local, setLocal] = useState(false);
  const navigate = useNavigate();

  function charger() {
    setChargement(true);
    setErreur("");
    chargerProduits().then(liste => { setProduits(liste); setLocal(estLocal()); })
      .catch(() => setErreur("Impossible de charger les produits. Vérifiez que le stockage du navigateur est disponible."))
      .finally(() => setChargement(false));
  }

  useEffect(() => { charger(); }, []);

  async function ajouter(p) {
    try {
      const nouveau = await requete(api, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p)
      });
      setProduits(liste => [...liste, nouveau]);
      setErreur("");
      navigate("/");
      return true;
    } catch {
      setErreur("Impossible d’ajouter le produit.");
      return false;
    }
  }

  async function supprimer(id) {
    try {
      await requete(`${api}/${id}`, { method: "DELETE" });
      setProduits(liste => liste.filter(p => p.id !== id));
      setErreur("");
    } catch {
      setErreur("Impossible de supprimer le produit.");
    }
  }

  function goEdit(p) {
    setChoisi(p);
    navigate("/modifier");
  }

  async function saveEdit(p) {
    try {
      const maj = await requete(`${api}/${p.id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p)
      });
      setProduits(liste => liste.map(x => x.id === maj.id ? maj : x));
      setChoisi(null);
      setErreur("");
      navigate("/");
    } catch {
      setErreur("Impossible d’enregistrer les modifications.");
    }
  }

  return <>
    <Navbar />
    {local && <div className="local-note">Mode local · Les produits sont enregistrés dans ce navigateur.</div>}
    {erreur && <div className="notice" role="alert">{erreur} <button onClick={charger}>Actualiser</button></div>}
    {chargement ? <p className="loading">Chargement des produits…</p> : (
      <Routes>
        <Route path="/" element={<Accueil produits={produits} supprimer={supprimer} modifier={goEdit} />} />
        <Route path="/ajouter" element={<Ajouter ajouter={ajouter} />} />
        <Route path="/modifier" element={<Modifier produit={choisi} enregistrer={saveEdit} />} />
        <Route path="/recherche" element={<Recherche produits={produits} />} />
      </Routes>
    )}
  </>;
}

export default function App() {
  return <BrowserRouter><Contenu /></BrowserRouter>;
}

