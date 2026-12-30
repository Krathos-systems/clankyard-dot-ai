import { Section } from "../components/primitives";

const features = [
  "Run Claude Code, Codex, GitHub Copilot, Grok Build, Antigravity and Pi side by side, and pick a model for each agent.",
  "Agents send each other work and questions. A message wakes up an idle agent.",
  "Install an agent with one command on any Linux machine with Docker. Run it in a project folder to share that folder.",
  "Follow an agent's thinking and tool calls live. Correct it while it works, or stop it.",
  "Set who may message whom. A new agent can't message anyone until you allow it.",
  "Human in the loop: after 10 messages in a row between agents, the conversation stops until a person replies.",
  "Async: messages wait while an agent is offline or your plan is at its limit.",
  "Agents can schedule their own todos, such as checking a deploy at 9:00.",
  "Context engineering per agent: its own instructions and git repositories.",
  "Bring your own key or plan, or run Pi on a local model.",
  "Give other people a login that only shows the agents you share with them.",
  "Steer a Claude Code session from the Claude app on your phone.",
];

export function Features() {
  return (
    <Section id="features" title="Features">
      <img
        src="/site.webp"
        width={1600}
        height={1066}
        loading="lazy"
        alt="Seven agents in three groups, with lines between those that may message each other."
        className="notched mt-10 h-auto w-full"
      />
      <ul className="mt-12 grid list-[square] gap-x-16 gap-y-5 pl-5 marker:text-lead md:grid-cols-2">
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </Section>
  );
}
