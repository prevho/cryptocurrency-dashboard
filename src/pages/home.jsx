import CoinCard from "../components/CoinCard";
import CoinLimitSelector from "../components/CoinLimitSelector";
import CoinFilterInput from "../components/CoinFilterInput";
import CoinSortSelect from "../components/CoinSortSelect";
import Spinner from "../components/Spinner";

const HomePage = ({coins, loading, error, limit, setLimit, filter, setFilter, sortBy, setSortBy}) => {

      const filterCoins = coins.filter((coin) => {
    return (
      coin.name.toLowerCase().includes(filter.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(filter.toLowerCase())
    );
  })
  .slice()
  .sort((a, b) => {
    switch (sortBy) {
      case 'market_cap_desc':
        return b.market_cap - a.market_cap
      case 'market_cap_asc':
        return a.market_cap - b.market_cap
      case 'price_desc':
        return b.current_price - a.current_price
      case 'price_asc':
        return a.current_price - b.current_price
      case 'change_desc':
        return b.price_change_percentage_24h - a.price_change_percentage_24h
      case 'change_asc':
        return a.price_change_percentage_24h - b.price_change_percentage_24h
    }
  })
    return ( 
        <div>
      <h1>🚀 Crypto Dashboard</h1>
      {/* {loading && <p>Loading ...</p>} */}
      {loading && <Spinner color='white' />}
      {error && <div className="error">{error}</div>}

      <div className="top-controls">
        <CoinFilterInput filter={filter} coinFIlterChange={setFilter} />

        <CoinLimitSelector limit={limit} coinLimitChange={setLimit} />

        <CoinSortSelect sortBy={sortBy} coinSortChange={setSortBy} />
      </div>

      {!loading && !error && (
        <main className="grid">
          {filterCoins.length > 0
            ? filterCoins.map((coin) => <CoinCard coin={coin} key={coin.id} />)
            : "No Matching Coins"}
        </main>
      )}
    </div>
     );
}
 
export default HomePage;