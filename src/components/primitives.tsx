import type { ReactNode } from "react";

export function Section({ id, title, children, className = "" }: { id?: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`px-5 py-16 sm:px-8 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 max-w-4xl text-balance font-sign text-2xl leading-tight sm:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
