import { gameManager } from "./store";

export function StartLogger() {
  setInterval(() => {
    gameManager.showGames();
  }, 5000);
}
