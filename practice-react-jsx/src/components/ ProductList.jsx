import ProductCard from "./ProductCard";

const ProductList = ({ products, cartItems, onAddToCart }) => {
  if (products.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500">
        <p className="text-xl font-medium">No products found.</p>
        <p>Try a different search term.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          cartItems={cartItems}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductList;