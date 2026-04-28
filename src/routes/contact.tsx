import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Phone, Mail, Loader2, CheckCircle2 } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('https://formspree.io/f/mnjlkydo', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setSubmitted(true)
        form.reset()
      } else {
        alert("Submission failed. Make sure your Formspree form is active.")
      }
    } catch (error) {
      console.error("Connection error:", error)
      alert("Network error. Please check your internet connection.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-black text-white font-sans">
      <Header />
      <main className="flex-1 mx-auto max-w-7xl px-6 py-16 w-full grid lg:grid-cols-2 gap-16">
        {/* Left Side: Contact Info */}
        <div className="flex flex-col justify-center">
          <p className="text-red-600 font-mono text-xs mb-4 uppercase tracking-[0.2em] font-bold">
            // Get in touch
          </p>
          <h1 className="text-6xl font-extrabold mb-8 leading-tight tracking-tighter">
            We answer in <span className="text-red-600">minutes</span>, not days.
          </h1>
          <p className="text-zinc-400 text-xl mb-12 max-w-md leading-relaxed">
            excellence and rapid works.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-5 bg-zinc-900/50 p-5 rounded-2xl border border-white/5">
              <div className="w-14 h-14 bg-red-600/10 rounded-xl flex items-center justify-center text-red-600">
                <Phone size={28} />
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">24/7 Hotline</p>
                <p className="text-xl font-bold">+9199050000000</p>
              </div>
            </div>
            <div className="flex items-center gap-5 bg-zinc-900/50 p-5 rounded-2xl border border-white/5">
              <div className="w-14 h-14 bg-red-600/10 rounded-xl flex items-center justify-center text-red-600">
                <Mail size={28} />
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Support Email</p>
                <p className="text-xl font-bold text-red-500">sarthakkumar993@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="relative">
          <div className="bg-zinc-900 border border-white/10 p-10 rounded-[2.5rem] shadow-2xl">
            {submitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={48} />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-2 text-white">Request Sent</h2>
                  <p className="text-zinc-400">Check your inbox. We will be in touch shortly thank you for your submission.</p>
                </div>
                <button 
                  onClick={() => setSubmitted(false)} 
                  className="px-8 py-3 bg-white/5 hover:bg-white/10 rounded-full text-sm font-bold transition-all border border-white/10"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-bold mb-6">Request ongoing</h2>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase text-zinc-500 font-black tracking-widest">Full Name</label>
                  <input name="name" placeholder="Eg:Sarthak Kumar" required className="w-full bg-black border border-white/10 p-4 rounded-xl focus:outline-none focus:border-red-600 transition-all text-white placeholder:text-zinc-700" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase text-zinc-500 font-black tracking-widest">Work Email</label>
                  <input name="email" type="email" placeholder="sarthak@example.com" required className="w-full bg-black border border-white/10 p-4 rounded-xl focus:outline-none focus:border-red-600 transition-all text-white placeholder:text-zinc-700" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase text-zinc-500 font-black tracking-widest">Venue / Hotel Name</label>
                  <input name="venue" placeholder="Sapthagiri Grand" required className="w-full bg-black border border-white/10 p-4 rounded-xl focus:outline-none focus:border-red-600 transition-all text-white placeholder:text-zinc-700" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase text-zinc-500 font-black tracking-widest">Message</label>
                  <textarea name="message" rows={3} placeholder="How can we help you?" className="w-full bg-black border border-white/10 p-4 rounded-xl focus:outline-none focus:border-red-600 transition-all text-white placeholder:text-zinc-700 resize-none" />
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 py-5 rounded-2xl font-black text-sm tracking-widest transition-all flex items-center justify-center gap-3 text-white shadow-lg shadow-red-600/20 active:scale-[0.98]"
                >
                  {loading ? <Loader2 className="animate-spin" /> : "DISPATCH REQUEST"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
