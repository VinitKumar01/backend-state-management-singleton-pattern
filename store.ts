import { randomUUIDv7 } from "bun";

interface ChessGame {
  id: string;
  whitePlayerId: string;
  blackPlayerId: string;
  moves: string[];
}

// Singleton pattern - only one instance of object can be created
class GameManager {
  static #instance: GameManager;
  #games: ChessGame[] = [];

  // private is ts specific, this is used here as we can't do #constructor() to make it private, is js we should throw error in constructor saying use .getInstance() instead
  private constructor() {}

  static getInstance(): GameManager {
    if (!GameManager.#instance) {
      GameManager.#instance = new GameManager();
    }

    return GameManager.#instance;
  }

  addMove(gameId: string, move: string) {
    const game = this.#games.find((game) => game.id === gameId);

    if (!game) {
      console.warn("No game found with this id");
      return;
    }
    game.moves.push(move);
    console.log(`Added ${move} to game ${gameId}`);
  }

  createGame(whitePlayerId: string, blackPlayerId: string): ChessGame {
    const game: ChessGame = {
      id: randomUUIDv7(),
      whitePlayerId,
      blackPlayerId,
      moves: [],
    };

    this.#games.push(game);
    console.log(`Added game: ${game.id}`);

    return game;
  }

  showGames() {
    console.log("Current games:");
    console.log(this.#games);
  }
}

export const gameManager = GameManager.getInstance();
