export default function Portfolio() {
  const projects = [
    {
      title: "Landing E-commerce",
      description: "Optimización de conversión + UI moderna",
    },
    {
      title: "Sistema de reservas",
      description: "Automatización de agenda y clientes",
    },
    {
      title: "Dashboard admin",
      description: "Control de métricas en tiempo real",
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl text-[#234A84] font-bold mb-10">
          Proyectos que hablan por nosotros
        </h2>

        <div className="grid md:grid-cols-3 gap-6 text-[#234A84]">
          {projects.map((p, i) => (
            <div key={i} className="p-6 border rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg">{p.title}</h3>
              <p className="text-gray-700 mt-2">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}