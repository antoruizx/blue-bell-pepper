export default function Footer() {
  return (
    <footer className="w-full flex justify-center bg-gray-100">
      <div className="w-full max-w-6xl py-8 px-6 flex justify-between">
        <p className="text-gray-600">© 2026 Blue Bell Pepper</p>

        <div className="flex gap-6 text-gray-500">
          <a>Servicios</a>
          <a>Portfolio</a>
          <a>Contacto</a>
        </div>
      </div>
    </footer>
  );
}

