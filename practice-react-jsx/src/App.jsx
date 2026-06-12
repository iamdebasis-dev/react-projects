import { useState } from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = PRODUCTS.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== productId)
    );
  };

  const handleUpdateQty = (productId, change) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, qty: item.qty + change }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-5">
      <Navbar cartCount={cartItems.length} />

      <div className="mt-6 flex flex-col gap-6 lg:flex-row">
        <div className="flex-1">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
          />

          <ProductList
            products={filteredProducts}
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
          />
        </div>

        <div className="w-full lg:w-80 shrink-0">
          <Cart
            cartItems={cartItems}
            onRemove={handleRemoveFromCart}
            onUpdateQty={handleUpdateQty}
          />
        </div>
      </div>
    </div>
  );
};

export default App;