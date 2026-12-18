"use client";

import type { ReactNode } from "react";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function PageShell({ eyebrow, title, description = "", children }: PageShellProps) {
  return (
    <main className="page-shell">
      <header className="page-heading">
        <div>
          <p className="page-eyebrow">{eyebrow}</p>
          <h1 className="page-title">{title}</h1>
        </div>
        {description ? <p className="page-description">{description}</p> : null}
      </header>
      <div className="page-content">{children}</div>
    </main>
  );
}
