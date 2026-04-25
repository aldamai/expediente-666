export default function HelpHint() {
  return (
    <div className="fixed bottom-4 right-5 z-[100] font-mono text-[10px] text-ink-dim tracking-wider opacity-50 pointer-events-none hidden md:block">
      <kbd>←</kbd> <kbd>→</kbd> navegar &nbsp;·&nbsp; <kbd>R</kbd> reiniciar &nbsp;·&nbsp;{" "}
      <kbd>F</kbd> pantalla completa
    </div>
  );
}
