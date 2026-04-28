export function Footer() {
  return (
    <footer className="border-t border-border mt-32 bg-card/40">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-bold text-xl">CRISIS HUB</div>
          <p className="mt-2 text-sm text-muted-foreground max-w-sm">
            24/7 emergency coordination for hotels, resorts, restaurants and venues. Built for the moments that matter.
          </p>
        </div>
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">Hotlines</div>
          <div className="font-mono text-2xl text-emergency">+919905666000000-HELP</div>
        </div>
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">Status</div>
          <div className="flex items-center gap-2 text-sm"><span className="h-2 w-2 rounded-full bg-safe animate-blink" /> All systems operational</div>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center font-mono text-xs text-muted-foreground">
        © 2026 Crisis Hub — created by Sarthak Kumar
      </div>
    </footer>
  );
}
