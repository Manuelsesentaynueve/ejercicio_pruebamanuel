import React, { createContext, useContext, useState, ReactNode } from "react";

type Game = { date: string; moves: number };

type GamesContextType = {
  history: Game[];
  addGame: (game: Game) => void;
};

const GamesContext = createContext<GamesContextType | undefined>(undefined);

export const GamesProvider = ({ children }: { children: ReactNode }) => {
  const [history, setHistory] = useState<Game[]>([]);

  const addGame = (game: Game) => {
    setHistory((prev) => [...prev, game]);
  };

  return (
    <GamesContext.Provider value={{ history, addGame }}>
      {children}
    </GamesContext.Provider>
  );
};

export const useGames = () => {
  const context = useContext(GamesContext);
  if (!context) throw new Error("useGames debe usarse dentro de GamesProvider chele");
  return context;
};
