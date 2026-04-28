import { createFileRoute } from '@tanstack/react-router'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import SOSPanel from '@/components/SOSPanel'

export const Route = createFileRoute('/sos')({
  component: () => <SOSPage />,
})

function SOSPage() {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Header />
      <main className="flex-1 mx-auto max-w-7xl px-6 py-12 w-full">
        <h1 className="text-4xl font-bold mb-8 text-white">Emergency Console</h1>
        <div className="max-w-2xl">
          <SOSPanel />
        </div>
      </main>
      <Footer />
    </div>
  )
}
