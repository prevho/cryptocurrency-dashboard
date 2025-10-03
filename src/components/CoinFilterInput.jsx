const CoinFilterInput = ({ filter, coinFIlterChange }) => {
  return (
    <div className="filter">
      <input
        type="text"
        value={filter}
        placeholder="Filter Coins by name or symbol"
        onChange={(e) => coinFIlterChange(e.target.value)}
      />
    </div>
  );
};

export default CoinFilterInput;
