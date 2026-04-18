export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 items-center gap-16">

      <div>
        <p className="text-[#234A84] font-semibold mb-4">
          Soluciones tecnológicas para crecer
        </p>

        <h1 className="text-5xl font-bold leading-tight mb-6">
          Creamos soluciones digitales para automatizar, vender y escalar tu negocio.
        </h1>

        <p className="text-lg text-slate-600 mb-8">
          Desarrollo web, software a medida y automatizaciones para empresas que quieren crecer.
        </p>

        <div className="flex gap-4 mb-8">
          <a
            href="#contacto"
            className="bg-[#234A84] text-white px-6 py-4 rounded-xl font-semibold"
          >
            Agendar Consulta
          </a>

          <a
            href="#portfolio"
            className="border border-slate-300 px-6 py-4 rounded-xl"
          >
            Ver Proyectos
          </a>
        </div>

        <div className="flex gap-6 text-sm font-medium">
          <span>✓ Desarrollo Web</span>
          <span>✓ Automatización</span>
          <span>✓ Software a medida</span>
        </div>

      </div>


      <div className="bg-slate-200 rounded-3xl h-[500px] flex items-center justify-center">
        Mockup Laptop
      </div>

    </section>
  );
}