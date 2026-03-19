export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 text-center">
      <p className="text-2xl font-bold text-white">Cuotify</p>
      <p className="mt-1 text-sm text-gray-500">Organizá tus finanzas y pagos en un solo lugar</p>
      <p className="mt-6 text-xs text-gray-600">
        © {new Date().getFullYear()} Cuotify. Todos los derechos reservados.
      </p>
    </footer>
  );
}
