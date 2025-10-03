import { useState, useEffect } from "react";
// import CoinCard from "./components/CoinCard";
// import CoinLimitSelector from "./components/CoinLimitSelector";
// import CoinFilterInput from "./components/CoinFilterInput";
// import CoinSortSelect from "./components/CoinSortSelect";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import { Routes, Route } from "react-router";
import Header from "./components/Header";
import NotFoundPage from "./pages/404";
import CoinDetailPage from "./pages/coin-detail";
const API_URL = import.meta.env.VITE_API_URL;
// const API_URL =
//   "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

const App = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("market_cap_desc");

  // async await method which is cleaner with promises
  //check App-duplicate.jsx for the other method
  useEffect(() => {
    const fetchCoins = async () => {
      try {
        // const res = await fetch(API_URL);
        const res = await fetch(
          `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
        );
        if (!res.ok) throw new Error("Failed to fetch data Again");
        const data = await res.json();
        // console.log(data);
        setCoins(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, [limit]);

  // Fetching the data methods

  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              coins={coins}
              loading={loading}
              error={error}
              limit={limit}
              setLimit={setLimit}
              filter={filter}
              setFilter={setFilter}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          }
        />

        <Route path="/about" element={<AboutPage />} />
        <Route path="/coin/:id" element={<CoinDetailPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default App;
