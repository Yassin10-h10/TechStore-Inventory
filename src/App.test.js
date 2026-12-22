import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le tableau de bord", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => [{ id: "1", nom: "Clavier", categorie: "Accessoires", prix: 250, quantite: 4 }]
  });
  render(<App />);
  expect(await screen.findByText("Clavier")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Tableau de bord" })).toBeInTheDocument();
});
