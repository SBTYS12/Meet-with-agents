"use client";
import { useEffect } from "react";

interface Props {
  src: string;
}

export default function AgentAudio({ src }: Props) {
  useEffect(() => {
    const audio = new Audio(src);
    audio.play().catch(() => console.log("Impossible de jouer l'audio"));
  }, [src]);

  return null;
}
