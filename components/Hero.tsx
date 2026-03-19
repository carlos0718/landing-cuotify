export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-24 pb-20 text-center">
      {/* Glow de fondo */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[700px] rounded-full bg-indigo-600/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl">
        {/* Badge */}
        <span className="mb-6 inline-block rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
          Disponible para iOS y Android
        </span>

        {/* Título */}
        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl">
          Organizá tus{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            finanzas y pagos
          </span>{' '}
          en un solo lugar
        </h1>

        {/* Descripción */}
        <p className="mx-auto mb-10 max-w-xl text-lg text-gray-400">
          Registrá préstamos, llevá el control de tus deudas, visualizá vencimientos y recibí
          recordatorios automáticos. Todo desde tu celular, sin complicaciones.
        </p>

        {/* CTAs */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#"
            className="flex items-center gap-3 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            App Store
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/10"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.18 23.76c.34.19.73.19 1.07 0l10.85-6.26-2.35-2.35L3.18 23.76zm14.59-8.43L5.57 8.7 3.18.24C2.84.05 2.45.05 2.11.24L2 .31v23.38l.11.07c.34.19.73.19 1.07 0l12.6-7.27-2.35-2.36 4.34 1.18zM22.5 10.63l-2.78-1.6-2.69 2.69 2.69 2.69 2.81-1.62c.8-.46.8-1.7-.03-2.16zM4.25.24L15.1 6.5l-2.35 2.35L4.25.24z" />
            </svg>
            Google Play
          </a>
        </div>

        {/* Mockup del celular */}
        <div className="mt-16 flex justify-center">
          <div className="relative w-56 rounded-[2.5rem] border-4 border-white/10 bg-[#1a1a2e] p-3 shadow-2xl shadow-indigo-900/40">
            {/* Notch */}
            <div className="mx-auto mb-2 h-5 w-20 rounded-full bg-black" />
            {/* Pantalla simulada */}
            <div className="space-y-2 rounded-2xl bg-[#0f0f1a] p-3">
              <div className="h-5 w-3/4 rounded-full bg-indigo-500/30" />
              <div className="h-3 w-1/2 rounded-full bg-white/10" />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="h-14 rounded-xl bg-indigo-600/30" />
                <div className="h-14 rounded-xl bg-purple-600/20" />
              </div>
              <div className="h-24 rounded-xl bg-white/5" />
              <div className="h-3 w-full rounded-full bg-white/10" />
              <div className="h-3 w-4/5 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
