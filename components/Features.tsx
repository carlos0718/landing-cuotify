const features = [
  {
    icon: '💸',
    title: 'Registrá préstamos y cobros',
    description:
      'Creá registros detallados con tasas de interés simple o francesa, plazos semanales o mensuales, y penalizaciones por mora. Todo calculado automáticamente.',
  },
  {
    icon: '📋',
    title: 'Controlá tus deudas',
    description:
      'Llevá el seguimiento de lo que debés, con cronograma de pagos, monto pendiente y estado de cada cuota. Sin hojas de cálculo, sin olvidos.',
  },
  {
    icon: '📅',
    title: 'Calendario de vencimientos',
    description:
      'Visualizá todos tus pagos en un calendario mensual. De un vistazo sabés qué vence esta semana y qué está al día.',
  },
  {
    icon: '🔔',
    title: 'Notificaciones automáticas',
    description:
      'Recibí alertas antes de que venzan tus cuotas. Configurá con cuántos días de anticipación querés ser avisado para no perder ningún pago.',
  },
];

export default function Features() {
  return (
    <section id="funcionalidades" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Todo lo que necesitás, en una sola app
          </h2>
          <p className="mx-auto max-w-xl text-gray-400">
            Diseñada para que cualquier persona pueda gestionar sus acuerdos financieros sin
            necesitar conocimientos contables.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-indigo-500/40 hover:bg-white/8"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/20 text-2xl">
                {f.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{f.title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
