const Cart = ({ cartItems, onRemove, onUpdateQty }) => {
    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
  
    return (
      <div className="sticky top-5 rounded-xl border-2 border-green-700 bg-white p-4">
        <h2 className="mb-4 text-2xl font-bold text-green-700">
          Your Cart
  
          {cartItems.length > 0 && (
            <span className="ml-2 text-sm font-normal text-gray-500">
              ({cartItems.length}{" "}
              {cartItems.length === 1 ? "item" : "items"})
            </span>
          )}
        </h2>
  
        {cartItems.length === 0 ? (
          <div className="py-6 text-center text-gray-500">
            <p className="mb-2 text-4xl">🛒</p>
            <p>Your cart is empty.</p>
            <p className="text-sm">
              Add some products to get started!
            </p>
          </div>
        ) : (
          <>
            <ul className="mb-4 list-none p-0">
              {cartItems.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 border-b border-gray-200 py-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">
                      {item.name}
                    </span>
  
                    <button
                      onClick={() => onRemove(item.id)}
                      className="px-1.5 py-0.5 text-sm text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button onClick={() => onUpdateQty(item.id, -1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 bg-white font-bold hover:bg-gray-100">−
                      </button>
                      <span className="min-w-5 text-center">
                        {item.qty}
                      </span>
  
                      <button onClick={() => onUpdateQty(item.id, 1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 bg-white font-bold hover:bg-gray-100"> +</button>
                    </div>
  
                    <span className="font-bold text-green-700">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between pt-3 text-lg font-bold">
              <span>Total</span>
              <span className="text-green-700">
                ${total.toFixed(2)}
              </span>
            </div>
  
            <button className="mt-4 w-full rounded-lg bg-green-700 px-4 py-3 text-base font-bold text-white transition hover:bg-green-800">
              Checkout →
            </button>
          </>
        )}
      </div>
    );
  };
  
  export default Cart;