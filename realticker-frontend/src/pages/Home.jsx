import { useEffect, useState } from "react";
import { getStocks } from "../services/api";
import StockTable from "../components/StockTable";
import Loader from "../components/Loader";
import Error from "../components/Error";
import { useNavigate } from "react-router-dom";

function Home() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    getStocks()
      .then((res) => {
        setStocks(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const handleSelect = (stock) => {
    navigate("/details", { state: stock });
  };

  if (loading) return <Loader />;
  if (error) return <Error />;

  return (
    <div className="container mt-4">
      <h2>Top 10 Stocks</h2>
      <StockTable stocks={stocks} onSelect={handleSelect} />
    </div>
  );
}

export default Home;