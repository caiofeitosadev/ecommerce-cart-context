import { useContext } from 'react';
import { CartContext } from '../../contexts/CartContext';
import { BiMinus, BiPlus } from 'react-icons/bi';
import { Link } from 'react-router';

function Cart() {
  const { cart, subTotal, addToCart, removeFromCart } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 min-h-[60vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-medium mb-5">Seu carrinho está vazio</h2>

        <Link
          to="/"
          className="bg-gray-900 text-white px-6 py-3 hover:bg-black transition rounded-sm"
        >
          Ver produtos
        </Link>
      </section>
    );
  }
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-5 mt-8 sm:mt-10 mb-12 sm:mb-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <h2 className="text-xl sm:text-2xl font-medium border-b border-gray-200 pb-4 mb-4 sm:mb-6">
            Carrinho
          </h2>

          <div className="hidden sm:grid grid-cols-[2fr_1fr_1fr_1fr] text-sm text-gray-500 pb-3 border-b border-gray-200">
            <span>Produto</span>
            <span>Preço</span>
            <span>Quantidade</span>
            <span className="text-right">Subtotal</span>
          </div>

          {cart.map((product) => (
            <div
              key={product.id}
              className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr_1fr] gap-4 sm:gap-0 items-start sm:items-center py-6 border-b border-gray-100"
            >
              <div className="flex items-center gap-4">
                <button className="text-gray-400 hover:text-black">×</button>

                <img
                  src={product.cover}
                  alt={product.title}
                  className="w-16 h-20 sm:w-20 sm:h-24 object-cover"
                />

                <Link to={`/products/${product.id}`}>
                  <span className="font-medium text-sm sm:text-base">
                    {product.title}
                  </span>
                </Link>
              </div>

              <span className="text-gray-600 text-sm sm:text-base">
                {product.price.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}
              </span>

              <div className="flex items-center gap-2">
                <button onClick={() => removeFromCart(product)}>
                  <BiMinus
                    size={20}
                    color="#fff"
                    className="bg-gray-900 hover:bg-gray-500 cursor-pointer"
                  />
                </button>

                <span className="w-6 text-center text-sm sm:text-base">
                  {product.amount}
                </span>

                <button onClick={() => addToCart(product)}>
                  <BiPlus
                    size={20}
                    color="#fff"
                    className="bg-gray-900 hover:bg-gray-500 cursor-pointer"
                  />
                </button>
              </div>

              <span className="text-left sm:text-right font-medium text-sm sm:text-base">
                {(product.price * product.amount).toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}
              </span>
            </div>
          ))}

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <input
              type="text"
              placeholder="Cupom"
              className="border border-gray-300 px-4 py-2 w-full sm:w-52 text-sm"
            />
            <button className="border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100">
              Aplicar cupom
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-medium border-b border-gray-200 pb-4 mb-4 sm:mb-6">
            Total no carrinho
          </h2>
          <div className="flex justify-between pb-3 border-b border-gray-100 text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-medium">
              {subTotal.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </span>
          </div>
          <div className="py-4 border-b border-gray-100 text-sm">
            <p className="text-gray-500 mb-3">Entrega</p>

            <label className="flex items-center gap-2 mb-2">
              <input type="radio" name="shipping" defaultChecked />
              Entrega grátis
            </label>

            <label className="flex items-center gap-2 mb-2">
              <input type="radio" name="shipping" />
              Taxa fixa: R$10,00
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="shipping" />
              Retirada: R$15,00
            </label>

            <p className="text-xs text-gray-400 mt-3">
              Opções de entrega serão atualizadas durante o checkout
            </p>

            <button className="text-sm underline mt-2 text-gray-600">
              Calcular entrega
            </button>
          </div>
          <div className="flex justify-between py-6 text-base font-medium">
            <span>Total</span>
            <span>
              {subTotal.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </span>
          </div>
          <button
            onClick={() =>
              alert(
                'Compra finalizada com sucesso! Esse projeto é apenas uma demonstração do uso de Context API do React junto ao TypeScript. Obrigado por testar!',
              )
            }
            className="w-full bg-gray-800 text-white py-4 text-sm hover:bg-black transition cursor-pointer"
          >
            Finalizar compra
          </button>
        </div>
      </div>
    </section>
  );
}

export default Cart;
