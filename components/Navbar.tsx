export default function Navbar() {
  return (
    <header className="w-full bg-white flex justify-center">
      <nav className="w-full max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
        
        <img
          src="/bbp-logo.png"
          alt="BBP"
          className="h-16 w-auto object-contain"
        />

        <div className="flex gap-8 text-black font-medium">
          <a href="#">Servicios</a>
          <a href="#">Portfolio</a>
          <a href="#">Cómo trabajamos</a>
          <a href="#">Contacto</a>
        </div>

      </nav>
    </header>
  );
}