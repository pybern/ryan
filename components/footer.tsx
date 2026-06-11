export function Footer() {
  return (
    <footer className="border-t border-fog bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-clay sm:flex-row sm:px-6">
        <p>
          <span className="font-display font-semibold text-ink">Forklore</span>{" "}
          — eat well, write it down.
        </p>
        <p className="text-xs">
          Demo build · everything lives in memory and resets on restart · no
          database harmed
        </p>
      </div>
    </footer>
  );
}
