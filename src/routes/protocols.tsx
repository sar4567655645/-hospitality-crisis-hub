import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Flame, HeartPulse, ShieldAlert, Cloud, Users, Zap } from "lucide-react";

export const Route = createFileRoute("/protocols")({
  head: () => ({
    meta: [
      { title: "Crisis Protocols — Crisis Hub" },
      { name: "description", content: "Step-by-step emergency playbooks for fire, medical, security, weather, power and guest threats in hospitality venues." },
      { property: "og:title", content: "Crisis Protocols — Crisis Hub" },
      { property: "og:description", content: "Battle-tested emergency playbooks for hospitality teams." },
    ],
  }),
  component: Protocols,
});

const PLAYBOOKS = [
  { icon: HeartPulse, title: "Medical Emergency", color: "emergency", steps: ["Trigger SOS · category Medical", "Send nearest medic-trained staff", "Auto-notify EMS with floorplan", "Clear elevator path · hold service lift", "Family liaison briefing within 10 min"] },
  { icon: Flame, title: "Fire / Smoke", color: "warning", steps: ["Activate panel · isolate zone", "Broadcast evacuation by floor", "Roll-call at muster points", "Coordinate with fire dept on arrival", "Document and post-incident review"] },
  { icon: ShieldAlert, title: "Security Threat", color: "emergency", steps: ["Silent SOS · category Security", "Lockdown affected wings", "Live CCTV stream to responders", "Guest comms via in-room system", "Hand-off to law enforcement"] },
  { icon: Cloud, title: "Severe Weather", color: "safe", steps: ["Monitor regional alerts", "Move guests from at-risk areas", "Stock shelter zones", "Backup power validation", "Daily status brief to GM"] },
  { icon: Zap, title: "Power / Infrastructure", color: "warning", steps: ["Switch to generator within 8s", "Account for guests in elevators", "Restore critical systems first", "Comms to engineering on-call", "ETA broadcast every 15 min"] },
  { icon: Users, title: "Guest Conflict", color: "emergency", steps: ["Discreet SOS from staff badge", "Plain-clothes security approach", "Separate parties · private suite", "Document with body-cam", "Escalate to law enforcement if needed"] },
];

function Protocols() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 mx-auto max-w-7xl px-6 py-16 w-full">
        <div className="font-mono text-xs uppercase tracking-widest text-emergency">// Playbooks</div>
        <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight">Crisis Protocols</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          Codified, drill-tested response sequences. Each playbook auto-loads on the responder's phone the moment a matching alert is dispatched.
        </p>

        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {PLAYBOOKS.map((p) => {
            const Icon = p.icon;
            return (
              <article key={p.title} className="rounded-2xl border border-border bg-gradient-panel p-7 shadow-panel">
                <header className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-lg bg-emergency/10 border border-emergency/30 text-emergency flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-2xl font-bold">{p.title}</h2>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">v2.4</span>
                </header>
                <ol className="mt-5 space-y-2">
                  {p.steps.map((s, i) => (
                    <li key={i} className="flex gap-3 rounded-md bg-secondary/40 px-3 py-2.5 text-sm">
                      <span className="font-mono text-emergency w-6">0{i + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
