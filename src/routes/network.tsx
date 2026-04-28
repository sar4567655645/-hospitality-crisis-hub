import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/network")({
  head: () => ({
    meta: [
      { title: "Response Network — Crisis Hub" },
      { name: "description", content: "412 venues across 38 countries running on the Crisis Hub response network." },
      { property: "og:title", content: "Response Network — Crisis Hub" },
      { property: "og:description", content: "Hospitality venues protected by the Crisis Hub network." },
    ],
  }),
  component: Network,
});

const NODES = [
  { city: "New York", venues: 38, status: "OK" },
  { city: "Tokyo", venues: 27, status: "OK" },
  { city: "Dubai", venues: 22, status: "DRILL" },
  { city: "London", venues: 41, status: "OK" },
  { city: "Singapore", venues: 19, status: "OK" },
  { city: "Paris", venues: 33, status: "OK" },
  { city: "Bali", venues: 14, status: "ALERT" },
  { city: "Sydney", venues: 18, status: "OK" },
  { city: "Cape Town", venues: 9, status: "OK" },
  { city: "Mumbai", venues: 24, status: "OK" },
  { city: "São Paulo", venues: 16, status: "DRILL" },
  { city: "Reykjavík", venues: 4, status: "OK" },
];

function statusClass(s: string) {
  if (s === "ALERT") return "text-emergency border-emergency/40 bg-emergency/10";
  if (s === "DRILL") return "text-warning border-warning/40 bg-warning/10";
  return "text-safe border-safe/40 bg-safe/10";
}

function Network() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 mx-auto max-w-7xl px-6 py-16 w-full">
        <div className="font-mono text-xs uppercase tracking-widest text-emergency">// Live network</div>
        <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight">Response Network</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">412 connected venues. 38 countries. One protocol. Updates stream in realtime from every node.</p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {NODES.map((n) => (
            <div key={n.city} className="rounded-xl border border-border bg-card p-5 hover:border-emergency/40 transition-colors">
              <div className="flex items-center justify-between">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Node</div>
                <span className={`font-mono text-[10px] px-2 py-0.5 rounded border ${statusClass(n.status)}`}>{n.status}</span>
              </div>
              <div className="mt-3 text-2xl font-bold">{n.city}</div>
              <div className="mt-1 text-sm text-muted-foreground">{n.venues} venues online</div>
              <div className="mt-4 h-1 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-gradient-emergency" style={{ width: `${Math.min(100, n.venues * 2.5)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
