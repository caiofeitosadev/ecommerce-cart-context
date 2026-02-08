import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { api } from '../../services/api';
import type { ProductData } from '../home';
import { BiCartAdd } from 'react-icons/bi';
import { CartContext } from '../../contexts/CartContext';

function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductData>();
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    async function getProduct() {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        console.log(err);
      }
    }
    getProduct();
  }, [id]);

  return (
    <main className="w-full max-w-7xl mx-auto px-5 mt-5 mb-5">
      {product && (
        <section className="grid md:grid-cols-2 grid-cols-1 gap-5 items-center justify-center">
          <div>
            <img src={product?.cover} alt={product?.title} />
          </div>
          <div className="grid gap-5">
            <h1 className="font-bold text-4xl text-gray-900">
              {product?.title}
            </h1>
            <span>{product?.description}</span>
            <span className="font-bold text-2xl">
              {product?.price.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </span>
            <button
              onClick={() => addToCart(product)}
              className="flex items-center justify-center gap-2 bg-sky-800 py-3 px-4 rounded-sm text-white cursor-pointer"
            >
              <BiCartAdd size={24} />
              Adicionar ao carrinho
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
export default Product;
