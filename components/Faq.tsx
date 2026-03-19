'use client';

import { useState } from 'react';

const faqs = [
  {
    q: '¿Cuotify es gratis?',
    a: 'Sí, Cuotify es completamente gratuita. Podés registrar préstamos, deudas y recibir notificaciones sin ningún costo.',
  },
  {
    q: '¿Cómo creo un nuevo registro?',
    a: 'Desde la pestaña "Préstamos" tocás el botón "+" y completás los datos del contacto y las condiciones del acuerdo. La app calcula automáticamente las cuotas y el cronograma de pagos.',
  },
  {
    q: '¿Puedo registrar tanto en pesos como en dólares?',
    a: 'Sí. Al crear el registro podés elegir entre ARS (pesos argentinos) y USD (dólares). La moneda elegida aplica a todo el cronograma de ese acuerdo.',
  },
  {
    q: '¿Mis datos están seguros?',
    a: 'Todos tus datos se almacenan de forma segura en la nube con cifrado, y solo vos podés acceder a ellos. Usamos Supabase como backend, con Row Level Security habilitado.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <div className="mb-14 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur"
            >
              <button
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white transition hover:bg-white/5"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span>{item.q}</span>
                <span className="ml-4 flex-shrink-0 text-indigo-400 text-lg">
                  {open === i ? '−' : '+'}
                </span>
              </button>
              {open === i && (
                <div className="border-t border-white/10 px-5 py-4">
                  <p className="text-sm leading-relaxed text-gray-400">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
