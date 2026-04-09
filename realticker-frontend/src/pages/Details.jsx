import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { analyzeStock } from "../services/api";
import Analysis from "../components/Analysis";
import Loader from "../components/Loader";

function Details() {
  const { state: stock } = useLocation();
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    analyzeStock(stock.historicalPrices)
      .then((res) => setAnalysis(res.data));
  }, [stock]);

  return (
    <div className="container mt-4">
      <h2>{stock.companyName}</h2>
      <p>Price: {stock.price}</p>

      {!analysis ? <Loader /> : <Analysis data={analysis} />}
    </div>
  );
}

export default Details;