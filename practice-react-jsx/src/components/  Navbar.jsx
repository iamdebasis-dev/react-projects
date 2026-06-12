const Navbar = ({ cartCount }) => {
    return (
      <nav className="flex items-center justify-between bg-green-700 text-white px-6 py-3 rounded-lg">
        <h1 className="m-0 text-2xl font-bold">ShopCart</h1>
  
        <div className="relative text-2xl">
          🛒
  
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </div>
      </nav>
    );
  };
  
  export default Navbar;