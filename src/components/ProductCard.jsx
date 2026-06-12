const ProductCard = ({ product, cartItems, onAddToCart }) => {
    const isSoldOut = product.stock === 0;
    const isInCart = cartItems.some((item) => item.id === product.id);
    const cartItem = cartItems.find((item) => item.id === product.id);
  
    return (
      <div className={`relative flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-4 ${
          isSoldOut ? "opacity-60" : "opacity-100"
        }`} >
        {isSoldOut && ( <div className="absolute top-3 right-3 rounded bg-red-500 px-2 py-0.5 text-xs font-bold text-white"> Sold Out</div>
        )}
        {isInCart && (
          <div className="absolute top-3 left-3 rounded bg-green-700 px-2 py-0.5 text-xs font-bold text-white">
            In Cart ({cartItem.qty})
          </div>
        )}
  
        <h3 className={`text-base font-semibold ${ isInCart ? "mt-5" : "mt-0" }`}>{product.name}</h3>
  
        <p className="text-sm text-gray-600">
          {product.category}
        </p>
  
        <p className="text-lg font-bold text-green-700">
          ${product.price.toFixed(2)}
        </p>
  
        {isSoldOut ? (
          <button disabled className="cursor-not-allowed rounded-md bg-gray-300 px-4 py-2 text-gray-500" >
            Sold Out</button>
        ) : (
          <button onClick={() => onAddToCart(product)} className="rounded-md bg-green-700 px-4 py-2 font-bold text-white transition hover:bg-green-800">
            {isInCart ? "Add More" : "Add to Cart"}
          </button>
        )}
      </div>
    );
  };
  
  export default ProductCard;