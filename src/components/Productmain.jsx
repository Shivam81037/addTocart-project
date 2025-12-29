import React from 'react';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../redux/productSlice';
import { addToCart } from '../redux/cartSlice';


const Productmain = () => {  
  
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return <div className="p-6 bg-gray-100 min-h-screen">Loading...</div>;
  }

  if (status === 'failed') {
    return <div className="p-6 bg-gray-100 min-h-screen">Error: {error}</div>;
  }


  return (
        <main className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-semibold mb-6">Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow p-4"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-40 object-contain"
            />
            <h3 className="mt-3 text-sm font-semibold line-clamp-2">
              {item.title}
            </h3>
            <p className="text-gray-600 mt-1">₹ {item.price}</p>

            <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg"
              onClick={() => dispatch(addToCart(item))}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Productmain;
