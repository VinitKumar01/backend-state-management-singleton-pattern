import { gameManager } from "./store";
import { StartLogger } from "./logger";

StartLogger();

setInterval(() => {
  const game = gameManager.createGame("vinitKumar01", "lalitKhatri01");
  gameManager.addMove(game.id, "e4");
}, 5000);
