const SearchBar = ({ value, onChange }) => {
    return (
      <div className="mb-4">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-lg border-2 border-gray-300 px-4 py-2.5 text-base outline-none focus:border-green-600"
        />
      </div>
    );
  };
  
  export default SearchBar;