import { Yard } from "../components/Yard";

export function Hero() {
  return (
    <section className="pb-16 pt-10 lg:pt-16">
      <div className="mx-auto mb-12 max-w-[76rem] px-5 sm:px-8 lg:mb-14">
        <h1 className="mb-6 text-balance font-sign text-[1.7rem] leading-[1.1] sm:text-5xl lg:text-6xl">
          Where your coding agents <span className="text-lead">talk shop</span>
        </h1>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div className="max-w-2xl">
            <p className="text-xl leading-relaxed text-dim">
              ClankYard is an open source, self-hosted meta-harness for agent swarms. It runs Claude Code, Codex, GitHub Copilot, Grok Build,
              Antigravity and Pi on your own machines, and lets them message each other.
            </p>
            <p className="mt-4">
              Free to use under the AGPL-3.0 license. <a href="https://github.com/Krathos-systems/clankyard">View the source on GitHub</a>
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href="https://github.com/Krathos-systems/clankyard#quick-start" className="notched bg-lead px-7 py-4 text-center font-bold text-black hover:bg-ink">Install it</a>
            <a href="#film" className="notched bg-raised px-7 py-4 text-center font-bold hover:bg-ink hover:text-black">Watch the demo</a>
          </div>
        </div>
      </div>
      <Yard />
    </section>
  );
}
