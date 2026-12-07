"use client";

import type { ReactNode } from "react";

type CinematicShellProps = {
  children: ReactNode;
};

declare global {
  interface Window {
    __portfolioLenis?: {
      stop: () => void;
      start: () => void;
    };
  }
}

export default function CinematicShell({ children }: CinematicShellProps) {
  return <>{children}</>;
}
