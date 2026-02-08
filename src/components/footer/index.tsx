import { Link } from 'react-router';

function Footer() {
  return (
    <footer className="w-full py-5 bg-sky-900 text-center">
      <nav className="flex flex-col gap-5 w-full max-w-7xl mx-auto px-5 items-center justify-between md:flex-row">
        <Link to={'/'} className="text-3xl text-white font-bold">
          Patas & Patinhas
        </Link>
        <Link to={'/cart'} className="relative">
          <span className="text-zinc-800 bg-white px-4 py-2 rounded-sm hover:opacity-90">
            Ir para o carrinho
          </span>
        </Link>
      </nav>
    </footer>
  );
}
export default Footer;
