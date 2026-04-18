import {
  Globe,
  Bot,
  AppWindow,
  Code2
} from "lucide-react";

export default function Services() {
  return (
    <section
      id="servicios"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <div className="text-center mb-14">
        <p className="text-[#234A84] font-semibold mb-3">
          Servicios
        </p>

        <h2 className="text-4xl font-bold mb-4">
          Soluciones para escalar negocios
        </h2>

        <p className="text-slate-600 max-w-2xl mx-auto">
          Diseñamos tecnología que mejora procesos,
          genera crecimiento y automatiza operaciones.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        <div className="p-8 rounded-2xl bg-white shadow-lg">
          <Globe size={40}/>
          <h3 className="text-xl font-semibold mt-6 mb-3">
            Desarrollo Web
          </h3>

          <p className="text-slate-600">
            Sitios modernos y escalables.
          </p>
        </div>


        <div className="p-8 rounded-2xl bg-white shadow-lg">
          <Bot size={40}/>
          <h3 className="text-xl font-semibold mt-6 mb-3">
            Automatización
          </h3>

          <p className="text-slate-600">
            Menos tareas manuales, más eficiencia.
          </p>
        </div>


        <div className="p-8 rounded-2xl bg-white shadow-lg">
          <AppWindow size={40}/>
          <h3 className="text-xl font-semibold mt-6 mb-3">
            Apps SaaS
          </h3>

          <p className="text-slate-600">
            Productos digitales para crecer.
          </p>
        </div>


        <div className="p-8 rounded-2xl bg-white shadow-lg">
          <Code2 size={40}/>
          <h3 className="text-xl font-semibold mt-6 mb-3">
            Software a medida
          </h3>

          <p className="text-slate-600">
            Soluciones hechas para tu negocio.
          </p>
        </div>

      </div>
    </section>
  );
}