import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const cart = useSelector((state) => state.cart.items);

  const totalAmount = cart.reduce(
    (total, item) => total + item.price,
    0
  ).toFixed(2);

  return (
    <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        ShopEasy
      </Link>

      <div className="flex gap-4">
        <div className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg">
          Total ₹ {totalAmount}
        </div>

        <Link
          to="/cart"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Cart ({cart.length})
        </Link>
      </div>
    </header>
  );
};

export default Header;
