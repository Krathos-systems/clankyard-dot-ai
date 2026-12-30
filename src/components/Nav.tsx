import { Robot } from "./Robot";

const link = "py-2 text-base hover:text-lead";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-ground">
      <nav className="mx-auto flex max-w-[76rem] items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-sign text-base sm:text-xl">
          <Robot name="clankyard" className="size-6 sm:size-7" />
          ClankYard
        </a>
        <div className="flex items-center gap-4 sm:gap-8">
          <a href="#features" className={`${link} hidden sm:inline`}>Features</a>
          <a href="#film" className={link}>Demo</a>
          <a href="#security" className={link}>Security</a>
          <a href="https://github.com/Krathos-systems/clankyard" className={link}>GitHub</a>
        </div>
      </nav>
    </header>
  );
}
