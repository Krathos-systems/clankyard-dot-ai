import { Section } from "../components/primitives";

const protections = [
  "An agent can only message the agents you chose.",
  "Through its tunnel it reaches the relay's port for agents, but not the web page, the database or other agents.",
  "It can reach the internet, but not your private network, except DNS, the git ports you name and, on Pi, the model server you name.",
  "The harness runs as an ordinary user without any Linux capability.",
  "An install command works once, and you must start it within 5 minutes. The private key never leaves the machine.",
];

const limits = [
  "An agent can read its own login, git key and MCP keys. Give it only what it may use.",
  "An agent, and whoever may message it, can change the files in a shared folder.",
  "The message limit is for accidents. It does not hold back a malicious agent.",
  "Whoever takes over the relay has the keys it keeps.",
];

function List({ title, items, className }: { title: string; items: string[]; className: string }) {
  return (
    <div className={`notched p-7 lg:p-9 ${className}`}>
      <h3 className="mb-5 font-sign text-xl">{title}</h3>
      <ul className="list-[square] space-y-4 pl-5 marker:text-lead">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export function Security() {
  return (
    <Section id="security" title="Security" className="bg-panel">
      <p className="max-w-3xl">Agents run commands on their own, inside a container.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <List title="Protections" items={protections} className="bg-raised" />
        <List title="Known limits" items={limits} className="bg-ground" />
      </div>
    </Section>
  );
}
