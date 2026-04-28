import { createFileRoute, Link } from '@tanstack/react-router'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Bell, Users, ShieldCheck, Activity, ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white relative selection:bg-red-500/30">
      
      {/* FIXED BACKGROUND EFFECTS */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,#450a0a,transparent)] opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_110%,#1a0505,transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        {/* Hero Section - Blue line removed */}
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-32">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-12 tracking-tighter leading-tight">
            When seconds matter, <br />
            <span className="text-red-600">press one button.</span>
          </h1>
          
          <Link to="/sos" className="bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-full font-black transition-all shadow-2xl shadow-red-900/40 active:scale-95 flex items-center gap-3 group">
            LAUNCH SOS CONSOLE 
            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </main>

        {/* Capabilities Section - All 4 Cards Live */}
        <section className="max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="mb-20">
            <p className="text-red-600 font-mono text-xs mb-4 uppercase tracking-[0.5em] font-bold">// Capabilities</p>
            <h2 className="text-5xl font-bold tracking-tighter">A command center in every pocket.</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* 1. ONE-TAP SOS */}
            <Link to="/sos" className="group block">
              <div className="p-10 bg-zinc-900/40 border border-white/10 rounded-[3rem] hover:border-red-600/50 transition-all duration-500 backdrop-blur-md h-full relative overflow-hidden shadow-2xl">
                <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center text-red-600 mb-8 group-hover:scale-110 transition-transform duration-500">
                  <Bell size={32} />
                </div>
                <h3 className="text-3xl font-bold mb-4">One-Tap SOS</h3>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  Geo-tagged alerts dispatched to security and emergency services in under two seconds.
                </p>
                <div className="mt-10 flex items-center gap-2 text-red-500 font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Open Console <ArrowRight size={18} />
                </div>
              </div>
            </Link>

            {/* 2. TEAM BROADCAST */}
            <Link to="/network" className="group block">
              <div className="p-10 bg-zinc-900/40 border border-white/10 rounded-[3rem] hover:border-blue-600/50 transition-all duration-500 backdrop-blur-md h-full relative shadow-2xl">
                <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:scale-110 transition-transform duration-500">
                  <Users size={32} />
                </div>
                <h3 className="text-3xl font-bold mb-4">Team Broadcast</h3>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  Push-to-talk channels grouped by department and floor — no extra hardware required.
                </p>
                <div className="mt-10 flex items-center gap-2 text-blue-500 font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  View Network <ArrowRight size={18} />
                </div>
              </div>
            </Link>

            {/* 3. PROTOCOL PLAYBOOKS */}
            <Link to="/protocols" className="group block">
              <div className="p-10 bg-zinc-900/40 border border-white/10 rounded-[3rem] hover:border-orange-600/50 transition-all duration-500 backdrop-blur-md h-full relative shadow-2xl">
                <div className="w-16 h-16 bg-orange-600/20 rounded-2xl flex items-center justify-center text-orange-600 mb-8 group-hover:scale-110 transition-transform duration-500">
                  <ShieldCheck size={32} />
                </div>
                <h3 className="text-3xl font-bold mb-4">Protocol Playbooks</h3>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  Step-by-step guidance auto-loaded based on incident type: fire, medical, or intruder.
                </p>
                <div className="mt-10 flex items-center gap-2 text-orange-500 font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Open Playbooks <ArrowRight size={18} />
                </div>
              </div>
            </Link>

            {/* 4. PULSE MONITORING */}
            <Link to="/network" className="group block">
              <div className="p-10 bg-zinc-900/40 border border-white/10 rounded-[3rem] hover:border-emerald-600/50 transition-all duration-500 backdrop-blur-md h-full relative shadow-2xl">
                <div className="w-16 h-16 bg-emerald-600/20 rounded-2xl flex items-center justify-center text-emerald-600 mb-8 group-hover:scale-110 transition-transform duration-500">
                  <Activity size={32} />
                </div>
                <h3 className="text-3xl font-bold mb-4">Pulse Monitoring</h3>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  Wearable integrations track lone-worker safety with automated fall detection.
                </p>
                <div className="mt-10 flex items-center gap-2 text-emerald-500 font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Check Status <ArrowRight size={18} />
                </div>
              </div>
            </Link>

          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}
