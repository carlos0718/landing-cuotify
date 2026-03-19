// Coloca tus capturas de pantalla en /public/screenshots/
// Nombre esperado: screen1.png, screen2.png, screen3.png
// Si no existen, se muestra un placeholder de color

const screens = [
  { label: 'Dashboard', color: 'from-indigo-600/40 to-purple-600/20' },
  { label: 'Mis préstamos', color: 'from-purple-600/40 to-pink-600/20' },
  { label: 'Calendario', color: 'from-pink-600/30 to-indigo-600/20' },
];

export default function Screenshots() {
  return (
    <section id="capturas" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Así se ve Cuotify
          </h2>
          <p className="text-gray-400">Interfaz limpia y clara, pensada para el uso diario.</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:items-end">
          {screens.map((s, i) => (
            <div
              key={s.label}
              className={`relative flex-shrink-0 transition-transform hover:-translate-y-2 ${
                i === 1 ? 'scale-105' : 'scale-95 opacity-80'
              }`}
            >
              {/* Marco del celular */}
              <div className="w-44 rounded-[2rem] border-4 border-white/15 bg-[#1a1a2e] p-2 shadow-2xl">
                {/* Notch */}
                <div className="mx-auto mb-1.5 h-4 w-16 rounded-full bg-black" />
                {/* Contenido */}
                <div
                  className={`h-72 rounded-2xl bg-gradient-to-b ${s.color} flex items-center justify-center`}
                >
                  {/* Si tenés screenshots reales, reemplazá por: */}
                  {/* <Image src={`/screenshots/screen${i + 1}.png`} fill alt={s.label} className="rounded-2xl object-cover" /> */}
                  <span className="text-sm font-medium text-white/50">{s.label}</span>
                </div>
              </div>
              {/* Label debajo */}
              <p className="mt-3 text-center text-xs font-medium text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-gray-600">
          * Los screenshots se actualizan con cada nueva versión de la app
        </p>
      </div>
    </section>
  );
}
