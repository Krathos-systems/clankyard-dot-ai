export function Footer() {
  return (
    <footer className="bg-panel px-5 py-10 text-base text-dim sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:justify-between md:gap-16">
        <p>
          ClankYard is made by <a href="https://krathos.systems/">Krathos Systems</a>, who also make{" "}
          <a href="https://krathos.systems/aegis">Aegis</a>. ClankYard is open source, and
          the code is on <a href="https://github.com/Krathos-systems/clankyard">GitHub</a>.
        </p>
        <p className="max-w-md">An independent project, not affiliated with the makers of these harnesses. Their names belong to them.</p>
      </div>
    </footer>
  );
}
