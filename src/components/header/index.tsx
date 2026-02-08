import { Link } from 'react-router';
import { FiShoppingCart } from 'react-icons/fi';
import { useContext } from 'react';
import { CartContext } from '../../contexts/CartContext';

function Header() {
  const { cartAmount } = useContext(CartContext);
  return (
    <header className="w-full py-5 bg-sky-900">
      <nav className="flex w-full max-w-7xl mx-auto px-5 items-center justify-between">
        <Link to={'/'} className="text-3xl text-white font-bold">
          Patas & Patinhas
        </Link>
        <Link to={'/cart'} className="relative">
          <FiShoppingCart size={24} color="#f9f9f9" />
          <span className="absolute -top-3 -right-5 bg-white flex items-center justify-center w-6 h-6 rounded-full text-xs">
            {cartAmount}
          </span>
        </Link>
      </nav>
    </header>
  );
}
export default Header;
