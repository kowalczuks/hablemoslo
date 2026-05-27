export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-teal-700">
          Hablemoslo
        </p>

        <h1 className="text-4xl font-bold tracking-tight">
          Encontrá apoyo psicológico accesible.
        </h1>

        <p className="mt-4 text-lg text-slate-600">
          Una plataforma simple para conectar personas con profesionales y
          centros de atención psicológica.
        </p>

        <button className="mt-8 rounded-full bg-teal-700 px-6 py-3 font-medium text-white hover:bg-teal-800">
          Buscar ayuda
        </button>
      </section>
    </main>
  );
}