import { Section } from "../components/primitives";

const questions = [
  ["Can I install it?", "Yes. It's free and open source, and you host it yourself, on a server or on your own computer. The README on GitHub has the steps."],
  ["What do I need to run it?", "Linux with Docker, and an account or key for one of the harnesses. Pi can also use your own model server."],
  ["Are all six harnesses tested?", "No. Codex, GitHub Copilot, Grok Build and Antigravity haven't run with a real account yet."],
  ["What does it cost to run?", "Your agents use your own plan or API key. Several at once use it up faster."],
  ["How many agents can I have?", "Up to 253 on one relay."],
];

export function GoodToKnow() {
  return (
    <Section title="FAQ" className="bg-panel">
      <dl className="mt-8 space-y-7">
        {questions.map(([q, a]) => (
          <div key={q} className="grid gap-1 md:grid-cols-2 md:gap-16">
            <dt className="text-xl font-bold">{q}</dt>
            <dd>{a}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
