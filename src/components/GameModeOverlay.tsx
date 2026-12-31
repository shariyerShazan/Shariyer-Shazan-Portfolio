"use client";

import React from "react";
import { GameMode } from "@/components/GameMode";
import { useGameMode } from "@/context/GameModeContext";

export const GameModeOverlay = () => {
  const { isGameActive } = useGameMode();
  if (!isGameActive) return null;
  return <GameMode />;
};
