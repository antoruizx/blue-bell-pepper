export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 items-center gap-16">

      <div>
        <h1 className="text-5xl font-bold leading-tight mb-6">
          Creamos soluciones digitales para automatizar, vender y escalar tu negocio
        </h1>

        <p className="text-lg text-slate-600 mb-8 text-white ">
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


    <div className="h-[500px] flex items-center justify-center">
      <img
        src="/laptop-mockup.jpg"
        alt="BBP Mockup"
        className="w-full max-w-xl scale-110 object-contain rounded-3xl shadow-2xl"
      />
    </div>

    </section>
  );
}