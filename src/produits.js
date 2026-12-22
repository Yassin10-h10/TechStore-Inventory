import initial from "./produits-initiaux.json";

const api = process.env.REACT_APP_PRODUCTS_URL || "http://localhost:3001/produits";
const cle = "techstore-produits-v1";
let modeLocal = false;
let memoire = null;
let chargementEnCours = null;

function lireLocal() {
  try {
    const valeur = localStorage.getItem(cle);
    if (valeur) {
      const liste = JSON.parse(valeur);
      if (Array.isArray(liste)) return liste;
    }
  } catch {
    // Le stockage peut être indisponible dans certains navigateurs.
  }
  return memoire || initial.produits;
}

function sauverLocal(liste) {
  memoire = liste;
  try { localStorage.setItem(cle, JSON.stringify(liste)); } catch {
    throw new Error("Stockage local indisponible");
  }
}

export function estLocal() { return modeLocal; }

async function chargerUneFois() {
  let existe = false;
  try { existe = localStorage.getItem(cle) !== null; } catch { /* stockage indisponible */ }
  if (existe || modeLocal) {
    modeLocal = true;
    const liste = lireLocal();
    sauverLocal(liste);
    return liste;
  }
  const controleur = new AbortController();
  const delai = setTimeout(() => controleur.abort(), 2500);
  try {
    const reponse = await fetch(api, { signal: controleur.signal });
    if (!reponse.ok) throw new Error("Réponse incorrecte");
    const liste = await reponse.json();
    if (!Array.isArray(liste)) throw new Error("Format incorrect");
    return liste;
  } catch {
    modeLocal = true;
    const liste = lireLocal();
    sauverLocal(liste);
    return liste;
  } finally {
    clearTimeout(delai);
  }
}

export function chargerProduits() {
  if (!chargementEnCours) {
    chargementEnCours = chargerUneFois().finally(() => { chargementEnCours = null; });
  }
  return chargementEnCours;
}

export async function requete(url, options = {}) {
  if (modeLocal) {
    const liste = lireLocal();
    const methode = options.method;
    const produit = options.body ? JSON.parse(options.body) : null;
    const id = decodeURIComponent(url.slice(api.length + 1));
    if (methode === "POST") {
      const nouveau = { ...produit, id: Date.now().toString() + Math.random().toString(36).slice(2, 7) };
      sauverLocal([...liste, nouveau]);
      return nouveau;
    }
    if (methode === "PUT") {
      if (!liste.some(p => String(p.id) === id)) throw new Error("Produit introuvable");
      sauverLocal(liste.map(p => String(p.id) === id ? produit : p));
      return produit;
    }
    if (methode === "DELETE") {
      sauverLocal(liste.filter(p => String(p.id) !== id));
      return null;
    }
  }
  const reponse = await fetch(url, options);
  if (!reponse.ok) throw new Error("Requête échouée");
  return reponse.status === 204 ? null : reponse.json();
}

export { api };

