import { useContext, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { CartContext } from '../../contexts/CartContext';
import { BiCartAdd } from 'react-icons/bi';
import { Link } from 'react-router';

export interface ProductData {
  id: string;
  title: string;
  description: string;
  price: number;
  cover: string;
}

function Home() {
  const [products, setProducts] = useState<ProductData[]>([]);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await api.get('/products');
        if (response) {
          setProducts(response.data);
        }
      } catch (err) {
        console.log(err);
      }
    }
    getProducts();
  }, []);

  return (
    <>
      <section className="grid lg:grid-cols-4 md:grid-cols-3 w-full max-w-7xl mx-auto px-5 mt-5 mb-5 gap-5">
        {products.map((product) => (
          <div key={product.id} className="flex flex-col gap-5 relative">
            <Link to={`/products/${product.id}`}>
              <img src={product.cover} alt={product.title} />
            </Link>
            <h2 className="text-left font-medium">{product.title}</h2>
            <span className="font-bold mb-15">
              {product.price.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </span>
            <button
              onClick={() => addToCart(product)}
              className="w-full flex items-center justify-center gap-2 bg-sky-800 py-3 px-4 rounded-sm text-white absolute right-0 bottom-0 cursor-pointer"
            >
              <BiCartAdd size={24} />
              Adicionar ao carrinho
            </button>
          </div>
        ))}
      </section>
    </>
  );
}
export default Home;
