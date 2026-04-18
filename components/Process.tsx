export default function Process() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <div className="text-center mb-14">
        <p className="text-[#234A84] font-semibold mb-3">
          Cómo trabajamos
        </p>

        <h2 className="text-4xl font-bold mb-4">
          Un proceso simple y efectivo
        </h2>

        <p className="text-slate-600">
          Te acompañamos desde la estrategia hasta la implementación.
        </p>
      </div>


      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <span className="text-5xl font-bold text-[#234A84]">
            01
          </span>

          <h3 className="text-xl font-semibold mt-6 mb-3">
            Diagnóstico
          </h3>

          <p className="text-slate-600">
            Analizamos necesidades y oportunidades.
          </p>
        </div>


        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <span className="text-5xl font-bold text-[#234A84]">
            02
          </span>

          <h3 className="text-xl font-semibold mt-6 mb-3">
            Estrategia
          </h3>

          <p className="text-slate-600">
            Diseñamos una solución para crecer.
          </p>
        </div>


        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <span className="text-5xl font-bold text-[#234A84]">
            03
          </span>

          <h3 className="text-xl font-semibold mt-6 mb-3">
            Desarrollo
          </h3>

          <p className="text-slate-600">
            Construimos la solución.
          </p>
        </div>


        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <span className="text-5xl font-bold text-[#234A84]">
            04
          </span>

          <h3 className="text-xl font-semibold mt-6 mb-3">
            Implementación
          </h3>

          <p className="text-slate-600">
            Lanzamos y optimizamos.
          </p>
        </div>

      </div>

    </section>
  );
}