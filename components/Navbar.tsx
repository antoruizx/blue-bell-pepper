export default function Navbar() {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <div className="text-xl font-bold text-[#234A84]">
          Blue Bell Pepper
        </div>

        <ul className="hidden md:flex gap-8 font-medium">
          <li>
            <a href="#servicios">Servicios</a>
          </li>

          <li>
            <a href="#portfolio">Portfolio</a>
          </li>

          <li>
            <a href="#contacto">Contacto</a>
          </li>
        </ul>

        <a
          href="#contacto"
          className="
          bg-[#234A84]
          text-white
          px-5
          py-3
          rounded-xl
          font-semibold
          hover:scale-105
          transition
          "
        >
          Agendar Consulta
        </a>

      </nav>
    </header>
  );
}