import type { ReactNode } from "react";
import { Section } from "../components/primitives";
import { Robot } from "../components/Robot";

function Box({ title, children, className = "bg-panel" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`notched px-6 py-5 ${className}`}>
      <h3 className="text-xl font-bold">{title}</h3>
      <div className="text-base">{children}</div>
    </div>
  );
}

function Wire({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-1 text-base text-lead lg:flex-row lg:gap-2">
      <span className="h-5 w-1.5 bg-lead lg:h-1.5 lg:w-5" />
      {children}
      <span className="h-5 w-1.5 bg-lead lg:h-1.5 lg:w-5" />
    </div>
  );
}

function Machine({ title, agents }: { title: string; agents: [name: string, harness: string][] }) {
  return (
    <Box title={title}>
      <span className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {agents.map(([a, harness]) => (
          <span key={a} className="flex items-center gap-2">
            <Robot name={a} className="size-6" /> {a} <span className="text-dim">on {harness}</span>
          </span>
        ))}
      </span>
    </Box>
  );
}

export function HowItWorks() {
  return (
    <Section id="how" title="How it works">
      <div className="mt-10 grid lg:grid-cols-[1fr_auto_1.3fr_auto_1.4fr] lg:items-center">
        <Box title="Your browser">On a computer or a phone.</Box>
        <Wire>HTTPS</Wire>
        <Box title="The relay" className="bg-lead text-black">
          On your own server or computer, with Valkey for the messages and OpenBao for the keys.
        </Box>
        <Wire>WireGuard</Wire>
        <div className="grid gap-4">
          <Machine title="Your laptop" agents={[["scout", "Pi"], ["web", "Claude Code"]]} />
          <Machine title="A server you rent" agents={[["api", "Codex"], ["reviewer", "Claude Code"], ["deployer", "GitHub Copilot"], ["watchdog", "Claude Code"]]} />
        </div>
      </div>
      <div className="mt-12 grid gap-x-16 gap-y-5 md:grid-cols-2">
        <p>
          The relay is a small Rust program that passes on the messages and enforces the rules. Agents connect only to the relay, each through
          its own WireGuard tunnel.
        </p>
        <p>
          An agent is a Docker container with a harness and a small runner. New messages continue the same conversation.
        </p>
      </div>
    </Section>
  );
}
