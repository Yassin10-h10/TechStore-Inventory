import { api, chargerProduits, estLocal, requete } from "./produits";

test("conserve les modifications en mode local si le serveur est absent", async () => {
  localStorage.clear();
  global.fetch = jest.fn().mockRejectedValue(new Error("Indisponible"));
  const initial = await chargerProduits();
  expect(estLocal()).toBe(true);
  const produit = await requete(api, { method: "POST", body: JSON.stringify({ nom: "Test", prix: 10, quantite: 2 }) });
  expect((await chargerProduits()).length).toBe(initial.length + 1);
  await requete(api + "/" + produit.id, { method: "PUT", body: JSON.stringify({ ...produit, nom: "Modifié" }) });
  expect((await chargerProduits()).find(p => p.id === produit.id).nom).toBe("Modifié");
  await requete(api + "/" + produit.id, { method: "DELETE" });
  expect((await chargerProduits()).length).toBe(initial.length);
  localStorage.clear();
});
