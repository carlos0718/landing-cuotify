import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Screenshots from '@/components/Screenshots';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#0f0f1a]/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-lg font-bold text-white">Cuotify</span>
          <div className="hidden gap-6 text-sm text-gray-400 sm:flex">
            <a href="#funcionalidades" className="transition hover:text-white">Funcionalidades</a>
            <a href="#capturas" className="transition hover:text-white">Capturas</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </div>
          <a
            href="#"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Descargar
          </a>
        </div>
      </nav>

      <Hero />
      <Features />
      <Screenshots />
      <Faq />
      <Footer />
    </main>
  );
}
