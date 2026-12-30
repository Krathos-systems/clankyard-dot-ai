import { Section } from "../components/primitives";

function Video({ name, label, className }: { name: string; label: string; className: string }) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={`/${name}.webp`}
      width={1280}
      height={720}
      aria-label={`Demo: ${label}`}
      className={`h-auto w-full ${className}`}
    >
      <source src={`/${name}.mp4`} type="video/mp4" />
    </video>
  );
}

export function Film() {
  return (
    <Section id="film" title="Demo" className="bg-panel">
      <p className="max-w-3xl">
        One agent sets up nine others to build a web shop. The conversations in these videos are scripted, and the videos are sped up.
      </p>
      <Video name="orchestrator" label="one agent sets up nine others to build a web shop" className="mt-10" />
      <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
        <div className="flex flex-col">
          <p className="mb-5">An agent tries to message another client's team. The relay refuses.</p>
          <Video name="the-wall" label="the relay refuses a message to another client's team" className="mt-auto" />
        </div>
        <div className="flex flex-col">
          <p className="mb-5">Agents move a shop to a new payment provider overnight, and wait for a person before it goes live.</p>
          <Video name="night-shift" label="agents work overnight and wait for a person before going live" className="mt-auto" />
        </div>
      </div>
    </Section>
  );
}
