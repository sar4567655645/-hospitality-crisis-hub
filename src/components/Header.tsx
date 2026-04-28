import { Link } from "@tanstack/react-router";
import { Siren } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-md bg-gradient-emergency shadow-glow">
            <Siren className="h-5 w-5 text-emergency-foreground" />
            <span className="absolute inset-0 rounded-md animate-pulse-ring" />
          </div>
          <div className="leading-tight">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Hospitality</div>
            <div className="font-bold text-lg tracking-tight">CRISIS HUB</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs uppercase tracking-wider">
          {[
            { to: "/", label: "Command" },
            { to: "/sos", label: "SOS" },
            { to: "/protocols", label: "Protocols" },
            { to: "/network", label: "Network" },
            { to: "/contact", label: "Contact" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="px-3 py-2 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              activeProps={{ className: "px-3 py-2 rounded text-foreground bg-secondary" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/sos"
          className="inline-flex items-center gap-2 rounded-md bg-gradient-emergency px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-emergency-foreground shadow-emergency hover:scale-105 transition-transform"
        >
          <span className="h-2 w-2 rounded-full bg-emergency-foreground animate-blink" />
          Send SOS
        </Link>
      </div>
    </header>
  );
}
