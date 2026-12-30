import { Section } from "../components/primitives";

export function Aegis() {
  return (
    <Section title="Harness engineering with Aegis">
      <p className="max-w-3xl">
        <a href="https://krathos.systems/aegis">Aegis</a> is our other product. It keeps instructions, skills, subagents and MCP servers in
        one place, and gives each agent the ones for its role and team. When you change a role, its agents pick that up before a later
        message. They check at most every 5 minutes.
      </p>
      <p className="mt-5 max-w-3xl">Aegis is optional. You need it only for MCP servers, skills and subagents.</p>
    </Section>
  );
}
