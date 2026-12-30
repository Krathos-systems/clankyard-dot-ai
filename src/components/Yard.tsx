import { useEffect, useState, type CSSProperties } from "react";
import { Robot } from "./Robot";

// The agents of the demo in ClankYard's README. All made up. The app draws an administrator as `operator`.
const CREW = [
  ["scout", "Library research"],
  ["web", "Shop frontend"],
  ["operator", "Sam"],
  ["api", "Shop backend"],
  ["reviewer", "Code reviewer"],
  ["deployer", "Deployments"],
  ["watchdog", "Morning checks"],
];

const MESSAGES = [
  { from: "operator", to: "api", text: "The checkout is slow for big carts. Can you fix it and have it reviewed?" },
  { from: "api", to: "reviewer", text: "Can you review fix/cart-timeout? I'm not sure about carts with a deleted product." },
  { from: "reviewer", to: "api", text: "Found a bug: a deleted product gets price 0 instead of an error." },
  { from: "api", to: "web", text: "The API now returns which product was deleted. Can you show that in the cart?" },
  { from: "api", to: "deployer", text: "fix/cart-timeout is reviewed and tested. Wait for Sam before you deploy it." },
  { from: "deployer", to: "watchdog", text: "Can you check the checkout tomorrow at 9:00?" },
  { from: "api", to: "operator", text: "Fixed and reviewed. A cart of 200 items now takes 1 query instead of 200." },
];

const place = (name: string) => CREW.findIndex(([n]) => n === name);
const middle = (name: string) => `${((place(name) + 0.5) / CREW.length) * 100}%`;
const title = (name: string) => CREW[place(name)][1];

/** The crew side by side in the yard, sending each other one message after another. */
export function Yard() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setAt((n) => (n + 1) % MESSAGES.length), 5000);
    return () => clearInterval(timer);
  }, []);
  const { from, to, text } = MESSAGES[at];
  return (
    <div aria-hidden="true" className="mx-auto max-w-[76rem] px-3 sm:px-8">
      <div className="notched grid min-h-36 content-center bg-ink px-6 py-5 text-ground sm:min-h-32 sm:px-8">
        <p className="text-base font-bold">
          {title(from)} to {title(to)}
        </p>
        <p className="text-lg leading-snug sm:text-2xl">{text}</p>
      </div>
      <div className="relative h-6">
        <span className="absolute top-0 h-2 w-6 -translate-x-1/2 bg-ink" style={{ left: middle(from) }} />
        <span className="absolute top-2 h-2 w-2 -translate-x-1/2 bg-ink" style={{ left: middle(from) }} />
      </div>
      <ul className="grid grid-cols-7">
        {CREW.map(([name]) => (
          <li key={name} className="flex justify-center">
            <Robot
              name={name}
              className={`size-9 sm:size-16 lg:size-24 ${name === to ? "motion-safe:[animation:hop_0.5s_steps(4)_1.4s_2]" : ""}`}
            />
          </li>
        ))}
      </ul>
      {/* The ground they stand on, and the message on its way. */}
      <div className="relative h-3 bg-raised">
        <span
          key={at}
          className="absolute top-0 size-3 -translate-x-1/2 bg-lead motion-safe:animate-carry motion-reduce:hidden"
          style={{ "--from": middle(from), "--to": middle(to) } as CSSProperties}
        />
      </div>
      <ul className="mt-3 hidden grid-cols-7 text-center text-sm text-dim md:grid">
        {CREW.map(([name, label]) => (
          <li key={name}>{label}</li>
        ))}
      </ul>
    </div>
  );
}
